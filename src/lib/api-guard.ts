import { NextResponse, type NextRequest } from 'next/server';
import { SITE_URL } from '@/lib/site';

/** JSON response that is never cached. */
export function json(body: unknown, status = 200, extra: Record<string, string> = {}) {
  return NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store', ...extra } });
}

/** CSRF defence: the request must originate from this site. */
export function isSameOrigin(req: NextRequest): boolean {
  const site = req.headers.get('sec-fetch-site');
  if (site && site !== 'same-origin' && site !== 'none') return false;

  const origin = req.headers.get('origin');
  if (!origin) return false;
  let originHost: string;
  try {
    originHost = new URL(origin).host;
  } catch {
    return false;
  }
  const allowed = new Set<string>([new URL(SITE_URL).host]);
  const host = req.headers.get('host');
  const fwdHost = req.headers.get('x-forwarded-host');
  if (host) allowed.add(host);
  if (fwdHost) allowed.add(fwdHost.split(',')[0].trim());
  return allowed.has(originHost);
}

/** Read a bounded JSON body. Returns a Response on failure, or the parsed value. */
export async function readJson(req: NextRequest, maxBytes: number): Promise<{ ok: true; data: unknown } | { ok: false; res: NextResponse }> {
  if (!(req.headers.get('content-type') || '').toLowerCase().startsWith('application/json')) {
    return { ok: false, res: json({ ok: false, error: 'unsupported_media_type' }, 415) };
  }
  const declared = Number(req.headers.get('content-length') || 0);
  if (declared > maxBytes) return { ok: false, res: json({ ok: false, error: 'payload_too_large' }, 413) };

  let raw: string;
  try {
    raw = await req.text();
  } catch {
    return { ok: false, res: json({ ok: false, error: 'bad_request' }, 400) };
  }
  if (raw.length > maxBytes) return { ok: false, res: json({ ok: false, error: 'payload_too_large' }, 413) };
  try {
    return { ok: true, data: JSON.parse(raw) };
  } catch {
    return { ok: false, res: json({ ok: false, error: 'bad_json' }, 400) };
  }
}
