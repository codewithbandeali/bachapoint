import type { NextRequest } from 'next/server';
import { randomBytes } from 'node:crypto';
import { validateOrder } from '@/lib/order';
import { clientIp, rateLimit } from '@/lib/rate-limit';
import { isSameOrigin, json, readJson } from '@/lib/api-guard';
import { deliverToWebhook } from '@/lib/webhook';
import { SITE_URL } from '@/lib/site';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_BODY_BYTES = 20_000;
const ID_ALPHABET = 'ABCDEFGHJKMNPQRSTVWXYZ23456789'; // no look-alike characters

function newOrderId(): string {
  const bytes = randomBytes(8);
  let id = '';
  for (const b of bytes) id += ID_ALPHABET[b % ID_ALPHABET.length];
  return `EK-${new Date().getFullYear()}-${id}`;
}

export async function POST(req: NextRequest) {
  if (!isSameOrigin(req)) return json({ ok: false, error: 'forbidden' }, 403);
  if (!(req.headers.get('content-type') || '').toLowerCase().startsWith('application/json')) {
    return json({ ok: false, error: 'unsupported_media_type' }, 415);
  }

  const ip = clientIp(req.headers);
  const burst = rateLimit(`order:burst:${ip}`, 5, 10 * 60_000);
  const hourly = rateLimit(`order:hour:${ip}`, 20, 60 * 60_000);
  if (!burst.ok || !hourly.ok) {
    return json({ ok: false, error: 'rate_limited' }, 429, { 'Retry-After': String(Math.max(burst.retryAfter, hourly.retryAfter)) });
  }

  const body = await readJson(req, MAX_BODY_BYTES);
  if (!body.ok) return body.res;
  const input = body.data;

  // Honeypot: real users never fill this hidden field. Pretend success to bots.
  if (typeof input === 'object' && input !== null && (input as Record<string, unknown>).website) {
    return json({ ok: true, orderId: newOrderId() });
  }

  const result = validateOrder(input);
  if (!result.ok) return json({ ok: false, error: 'validation_failed', fields: result.errors }, 422);

  const { order } = result;
  const orderId = newOrderId();

  const delivered = await deliverToWebhook(
    process.env.ORDER_WEBHOOK_URL,
    process.env.ORDER_WEBHOOK_SECRET,
    { orderId, createdAt: new Date().toISOString(), site: SITE_URL, ...order },
    'orders',
  );
  // Never confirm an order that nothing will store.
  if (!delivered) return json({ ok: false, error: 'ordering_unavailable' }, 503, { 'Retry-After': '300' });

  if (process.env.NODE_ENV !== 'production' && !process.env.ORDER_WEBHOOK_URL) {
    console.info(`[orders] DEV ONLY - order ${orderId} accepted but NOT stored (no ORDER_WEBHOOK_URL). Total: ${order.totals.total}`);
  }

  return json({
    ok: true,
    orderId,
    totals: order.totals,
    items: order.lines.map(l => ({ name: l.name, quantity: l.quantity, lineTotal: l.lineTotal })),
  });
}

// Everything else is rejected.
export function GET() {
  return json({ ok: false, error: 'method_not_allowed' }, 405, { Allow: 'POST' });
}
