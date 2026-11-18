import type { NextRequest } from 'next/server';
import { randomBytes } from 'node:crypto';
import { validateOrder } from '@/lib/order';
import { clientIp, rateLimit } from '@/lib/rate-limit';
import { isSameOrigin, json, readJson } from '@/lib/api-guard';
import { deliverToWebhook } from '@/lib/webhook';
import { createWooOrder, getLiveOverlayForSkus, isWooOrderingConfigured } from '@/lib/woocommerce';
import { applyLive } from '@/lib/live';
import { findProductById } from '@/lib/catalog';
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

  // Prices and stock come from WooCommerce, fetched fresh for every order (never from the cache).
  // If WordPress is unreachable this is empty and the built-in catalogue prices are used.
  const orderedSkus = Array.isArray((input as { items?: unknown })?.items)
    ? [...new Set(((input as { items: unknown[] }).items)
        .map(item => (typeof item === 'object' && item !== null ? findProductById((item as { id?: unknown }).id)?.sku : undefined))
        .filter((sku): sku is string => Boolean(sku)))]
    : [];
  const live = await getLiveOverlayForSkus(orderedSkus);
  const result = validateOrder(input, id => {
    const product = findProductById(id);
    return product ? applyLive(product, live) : undefined;
  });
  if (!result.ok) return json({ ok: false, error: 'validation_failed', fields: result.errors }, 422);

  const { order } = result;
  let orderId = newOrderId();

  // An order is only confirmed once something has really stored it.
  let stored = false;

  if (isWooOrderingConfigured()) {
    // Primary destination: the order is created in WooCommerce (visible in WordPress admin).
    const woo = await createWooOrder(order, orderId);
    if (woo.ok) {
      orderId = `BP-${woo.number}`;
      stored = true;
    }
  }

  if (!stored && (process.env.ORDER_WEBHOOK_URL || !isWooOrderingConfigured())) {
    // Backup destination (or, with no WooCommerce credentials at all, the original behaviour:
    // webhook in production; accepted-and-logged in development).
    stored = await deliverToWebhook(
      process.env.ORDER_WEBHOOK_URL,
      process.env.ORDER_WEBHOOK_SECRET,
      { orderId, createdAt: new Date().toISOString(), site: SITE_URL, ...order },
      'orders',
    );
    if (stored && process.env.NODE_ENV !== 'production' && !process.env.ORDER_WEBHOOK_URL) {
      console.info(`[orders] DEV ONLY - order ${orderId} accepted but NOT stored (no WooCommerce credentials or ORDER_WEBHOOK_URL). Total: ${order.totals.total}`);
    }
  }

  if (!stored) return json({ ok: false, error: 'ordering_unavailable' }, 503, { 'Retry-After': '300' });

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
