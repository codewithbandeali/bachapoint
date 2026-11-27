import type { NextRequest } from 'next/server';
import { clientIp, rateLimit } from '@/lib/rate-limit';
import { isSameOrigin, json, readJson } from '@/lib/api-guard';
import { deliverToWebhook } from '@/lib/webhook';
import { cleanText } from '@/lib/order';
import { SITE_URL } from '@/lib/site';
import { isWooOrderingConfigured, subscribeInWordPress } from '@/lib/woocommerce';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,255}\.[^\s@]{2,}$/;

export async function POST(req: NextRequest) {
  if (!isSameOrigin(req)) return json({ ok: false, error: 'forbidden' }, 403);
  if (!(req.headers.get('content-type') || '').toLowerCase().startsWith('application/json')) {
    return json({ ok: false, error: 'unsupported_media_type' }, 415);
  }

  const ip = clientIp(req.headers);
  const burst = rateLimit(`news:burst:${ip}`, 5, 10 * 60_000);
  const hourly = rateLimit(`news:hour:${ip}`, 15, 60 * 60_000);
  if (!burst.ok || !hourly.ok) {
    return json({ ok: false, error: 'rate_limited' }, 429, { 'Retry-After': String(Math.max(burst.retryAfter, hourly.retryAfter)) });
  }

  const body = await readJson(req, 2_000);
  if (!body.ok) return body.res;
  const input = (typeof body.data === 'object' && body.data !== null ? body.data : {}) as Record<string, unknown>;

  // Honeypot: bots fill the hidden field. Pretend success.
  if (input.website) return json({ ok: true });

  const email = cleanText(input.email, 120).toLowerCase();
  if (!EMAIL_RE.test(email)) return json({ ok: false, error: 'validation_failed', fields: { email: 'Please enter a valid email address.' } }, 422);

  // Primary destination: WordPress (Tools > Newsletter subscribers). Webhook is the fallback.
  let delivered = isWooOrderingConfigured() ? await subscribeInWordPress(email) : false;
  if (!delivered && (process.env.NEWSLETTER_WEBHOOK_URL || !isWooOrderingConfigured())) delivered = await deliverToWebhook(
    process.env.NEWSLETTER_WEBHOOK_URL,
    process.env.NEWSLETTER_WEBHOOK_SECRET,
    { email, subscribedAt: new Date().toISOString(), site: SITE_URL },
    'newsletter',
  );
  // Never say "subscribed" when the address was not stored anywhere.
  if (!delivered) return json({ ok: false, error: 'unavailable' }, 503, { 'Retry-After': '300' });

  if (process.env.NODE_ENV !== 'production' && !process.env.NEWSLETTER_WEBHOOK_URL && !isWooOrderingConfigured()) {
    console.info('[newsletter] DEV ONLY - address accepted but NOT stored (no NEWSLETTER_WEBHOOK_URL).');
  }
  return json({ ok: true });
}

export function GET() {
  return json({ ok: false, error: 'method_not_allowed' }, 405, { Allow: 'POST' });
}
