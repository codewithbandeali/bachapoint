/**
 * Central site configuration. Everything that used to be hard-coded
 * (brand, canonical domain, WhatsApp number) is read from here so a wrong
 * value can never silently ship to production.
 */

export const SITE_NAME = 'Bacha Pointe';
export const SITE_TAGLINE = 'Play · Learn · Grow';

const rawUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://bachapointe.com';

function normaliseUrl(value: string): string {
  try {
    const u = new URL(value);
    // Only http(s) origins are ever valid canonical bases.
    if (u.protocol !== 'https:' && u.protocol !== 'http:') return 'https://bachapointe.com';
    return u.origin;
  } catch {
    return 'https://bachapointe.com';
  }
}

export const SITE_URL = normaliseUrl(rawUrl);

/**
 * WhatsApp number in international format without "+" (e.g. 923001234567).
 * Deliberately has NO default: a placeholder number would route customers'
 * messages to a stranger. The widget stays hidden until this is configured.
 */
const rawWhatsApp = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '').replace(/\D/g, '');
export const WHATSAPP_NUMBER = /^\d{10,15}$/.test(rawWhatsApp) ? rawWhatsApp : '';

/** Optional public contact details; pages hide whatever is not configured. */
export const CONTACT_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(process.env.NEXT_PUBLIC_CONTACT_EMAIL || '')
  ? (process.env.NEXT_PUBLIC_CONTACT_EMAIL as string)
  : '';
export const CONTACT_PHONE = (process.env.NEXT_PUBLIC_CONTACT_PHONE || '').replace(/[^\d+\s-]/g, '').slice(0, 20);

export const absoluteUrl = (path = '/') => `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;

/** Public, indexable static pages (used by sitemap). */
export const STATIC_PAGES = [
  { path: '/', priority: 1.0, changeFrequency: 'daily' as const },
  { path: '/collections/new-arrivals', priority: 0.8, changeFrequency: 'daily' as const },
  { path: '/collections/best-sellers', priority: 0.8, changeFrequency: 'weekly' as const },
  { path: '/collections/sale', priority: 0.8, changeFrequency: 'daily' as const },
  { path: '/collections/gifts', priority: 0.7, changeFrequency: 'weekly' as const },
  { path: '/track-order', priority: 0.4, changeFrequency: 'yearly' as const },
  { path: '/about', priority: 0.5, changeFrequency: 'monthly' as const },
  { path: '/contact', priority: 0.5, changeFrequency: 'monthly' as const },
  { path: '/faq', priority: 0.5, changeFrequency: 'monthly' as const },
  { path: '/shipping-returns', priority: 0.4, changeFrequency: 'monthly' as const },
  { path: '/privacy-policy', priority: 0.3, changeFrequency: 'yearly' as const },
  { path: '/terms', priority: 0.3, changeFrequency: 'yearly' as const },
];

/** Shown on policy pages. Update whenever a policy changes. */
export const POLICY_LAST_UPDATED = '5 November 2026';
