import { createHmac } from 'node:crypto';

/**
 * POST a JSON payload to a configured webhook (signed with HMAC-SHA256 when a secret is set).
 *
 * Returns true only if the data really reached a destination:
 * - no URL configured: accepted in development only, never in production
 * - in production the URL must be https
 */
export async function deliverToWebhook(url: string | undefined, secret: string | undefined, payload: unknown, label: string): Promise<boolean> {
  const isProd = process.env.NODE_ENV === 'production';
  if (!url) return !isProd;

  let target: URL;
  try {
    target = new URL(url);
  } catch {
    console.error(`[${label}] webhook URL is not a valid URL`);
    return false;
  }
  if (isProd && target.protocol !== 'https:') {
    console.error(`[${label}] webhook URL must be https in production`);
    return false;
  }

  const body = JSON.stringify(payload);
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (secret) headers['X-Signature'] = `sha256=${createHmac('sha256', secret).update(body).digest('hex')}`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(target, { method: 'POST', headers, body, redirect: 'error', signal: controller.signal });
    return res.ok;
  } catch (err) {
    console.error(`[${label}] webhook delivery failed:`, err instanceof Error ? err.name : 'unknown');
    return false;
  } finally {
    clearTimeout(timer);
  }
}
