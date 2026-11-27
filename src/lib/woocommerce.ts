import 'server-only';
import { cache } from 'react';
import { ALL_PRODUCTS, GIFT_CARD_PRICE, GIFT_WRAP_PRICE } from '@/lib/catalog';
import { applyLive, type LiveOverlay } from '@/lib/live';
import type { ValidOrder } from '@/lib/order';
import type { Product } from '@/types';

/**
 * WordPress / WooCommerce integration (server only).
 *
 *  - READ  (public, no credentials): the WooCommerce Store API supplies live price, sale
 *    price, stock and the WooCommerce id for every product, matched to the built-in catalogue
 *    by SKU. If WordPress is slow or down, the built-in data is used, so the site never breaks.
 *  - WRITE (credentials, server only): placed orders are created in WooCommerce via the REST
 *    API using WC_API_USER / WC_API_PASSWORD (a WordPress application password).
 */

const STORE_URL = (process.env.WC_STORE_URL || 'https://admin.bachapointe.com').replace(/\/+$/, '');
const READ_TIMEOUT_MS = 6000;
/** Order-time lookups are on the checkout's critical path, so they wait longer than page reads. */
const ORDER_READ_TIMEOUT_MS = 15000;
/** WordPress sends order emails synchronously, which can make order creation slow (~18 s seen). */
const WRITE_TIMEOUT_MS = 45000;
/** How long page data may be served before it is refreshed from WooCommerce. */
export const CATALOG_REVALIDATE_SECONDS = 300;

interface StoreProduct {
  id: number;
  sku: string;
  is_in_stock: boolean;
  prices: { price: string; regular_price: string; sale_price: string; currency_minor_unit: number };
}

async function fetchStoreProducts(fresh: boolean, skus?: string[], timeoutMs = READ_TIMEOUT_MS): Promise<StoreProduct[] | null> {
  const all: StoreProduct[] = [];
  try {
    for (let page = 1; page <= 5; page++) {
      const skuFilter = skus && skus.length ? `&sku=${encodeURIComponent(skus.join(','))}` : '';
      const url = `${STORE_URL}/wp-json/wc/store/v1/products?per_page=100&page=${page}&_fields=id,sku,is_in_stock,prices${skuFilter}`;
      const res = await fetch(url, {
        ...(fresh ? { cache: 'no-store' as const } : { next: { revalidate: CATALOG_REVALIDATE_SECONDS, tags: ['wc-catalog'] } }),
        headers: { Accept: 'application/json' },
        signal: AbortSignal.timeout(timeoutMs),
      });
      if (!res.ok) return null;
      const batch = (await res.json()) as StoreProduct[];
      if (!Array.isArray(batch)) return null;
      all.push(...batch);
      const totalPages = Number(res.headers.get('x-wp-totalpages') || 1);
      if (page >= totalPages) break;
    }
    return all;
  } catch {
    return null; // network error / timeout: caller falls back to the built-in catalogue
  }
}

const SKU_TO_ID = new Map<string, string>();
for (const p of ALL_PRODUCTS) if (p.sku && !SKU_TO_ID.has(p.sku)) SKU_TO_ID.set(p.sku, String(p.id));

function toOverlay(items: StoreProduct[]): LiveOverlay {
  const overlay: LiveOverlay = {};
  for (const item of items) {
    const id = SKU_TO_ID.get(item.sku);
    if (!id) continue; // a WooCommerce product the site has no page for
    const scale = 10 ** (item.prices.currency_minor_unit ?? 0);
    const price = Number(item.prices.price) / scale;
    const regular = Number(item.prices.regular_price) / scale;
    if (!Number.isFinite(price) || price <= 0) continue;
    overlay[id] = {
      p: price,
      c: Number.isFinite(regular) && regular > price ? regular : null,
      s: item.is_in_stock,
      w: item.id,
    };
  }
  return overlay;
}

/**
 * Live prices/stock keyed by frontend product id. `fresh` bypasses the cache (used when an
 * order is placed, so charged prices are never stale). Empty object = WordPress unavailable.
 */
export const getLiveOverlay = cache(async (fresh = false): Promise<LiveOverlay> => {
  const items = await fetchStoreProducts(fresh);
  return items ? toOverlay(items) : {};
});

/**
 * Fresh (uncached) live data for just the products in an order, looked up by SKU. Much lighter
 * than the whole catalogue, so it stays fast and reliable on the checkout's critical path.
 */
export async function getLiveOverlayForSkus(skus: string[]): Promise<LiveOverlay> {
  if (skus.length === 0) return {};
  const items = await fetchStoreProducts(true, skus, ORDER_READ_TIMEOUT_MS);
  return items ? toOverlay(items) : {};
}

/** Catalogue products with live WooCommerce data layered on. */
export async function withLive<T extends Product>(products: readonly T[]): Promise<T[]> {
  const overlay = await getLiveOverlay();
  return products.map(p => applyLive(p, overlay));
}

// ---------------------------------------------------------------------------------------
// Orders
// ---------------------------------------------------------------------------------------

export function isWooOrderingConfigured(): boolean {
  return Boolean(process.env.WC_API_USER && process.env.WC_API_PASSWORD);
}

/** WooCommerce state codes for Pakistan. Anything unknown is passed through as text. */
const PK_STATE_CODES: Record<string, string> = {
  Punjab: 'PB',
  Sindh: 'SD',
  'Khyber Pakhtunkhwa': 'KP',
  Balochistan: 'BA',
  'Islamabad Capital Territory': 'IS',
  Islamabad: 'IS',
  'Gilgit-Baltistan': 'GB',
  'Azad Kashmir': 'JK',
};

/** WooCommerce rejects blank optional fields (e.g. an empty email), so leave them out entirely. */
function omitEmpty<T extends Record<string, string>>(obj: T): Partial<T> {
  return Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== '')) as Partial<T>;
}

export type WooOrderResult =
  | { ok: true; id: number; number: string; total: number }
  | { ok: false; reason: string };

/** Create the order in WooCommerce. Never throws: failures are returned so the API can decide. */
export async function createWooOrder(order: ValidOrder, ref: string): Promise<WooOrderResult> {
  const user = process.env.WC_API_USER;
  const password = process.env.WC_API_PASSWORD;
  if (!user || !password) return { ok: false, reason: 'not_configured' };

  const authHeader = 'Basic ' + Buffer.from(`${user}:${password}`).toString('base64');

  // Normally every line already carries its WooCommerce id (from the live lookup). If that lookup
  // failed, resolve the ids here through the authenticated API instead of refusing the order.
  for (const line of order.lines) {
    if (line.wcId || !line.sku) continue;
    try {
      const res = await fetch(`${STORE_URL}/wp-json/wc/v3/products?sku=${encodeURIComponent(line.sku)}&_fields=id,sku`, {
        cache: 'no-store',
        headers: { Authorization: authHeader },
        signal: AbortSignal.timeout(ORDER_READ_TIMEOUT_MS),
      });
      const found = res.ok ? ((await res.json()) as Array<{ id: number }>) : [];
      if (found[0]?.id) line.wcId = found[0].id;
    } catch {
      /* handled below */
    }
  }
  if (order.lines.some(l => !l.wcId)) {
    console.error('[orders] could not find these products in WooCommerce:', order.lines.filter(l => !l.wcId).map(l => l.sku).join(', '));
    return { ok: false, reason: 'product_not_in_woocommerce' };
  }

  const { customer, billing } = order;
  const city = customer.city === 'Other' ? customer.cityOther : customer.city;
  const [firstName, ...rest] = customer.fullName.split(' ');
  const lastName = rest.join(' ');
  const state = PK_STATE_CODES[customer.province] ?? customer.province;

  const shippingAddress = {
    first_name: firstName, last_name: lastName, address_1: customer.address,
    city, state, postcode: customer.postalCode, country: 'PK', phone: customer.phone,
  };
  const billingAddress =
    billing.type === 'different'
      ? (() => {
          const [bf, ...br] = billing.fullName.split(' ');
          return {
            first_name: bf, last_name: br.join(' '), address_1: billing.address, city: billing.city,
            state, postcode: billing.postalCode, country: 'PK', phone: billing.phone || customer.phone, email: customer.email,
          };
        })()
      : { ...shippingAddress, email: customer.email };

  const isCod = order.paymentMethod === 'cod';
  const lineItems = order.lines.map(l => {
    const base = l.unitPrice - (l.giftWrap ? GIFT_WRAP_PRICE : 0) - (l.giftCard ? GIFT_CARD_PRICE : 0);
    return {
      product_id: l.wcId,
      quantity: l.quantity,
      // Explicit amounts so WooCommerce's totals always equal what the customer was shown.
      subtotal: String(base * l.quantity),
      total: String(base * l.quantity),
    };
  });

  const feeLines: Array<{ name: string; total: string; tax_status: 'none' }> = [];
  for (const l of order.lines) {
    if (l.giftWrap) feeLines.push({ name: `Gift wrap: ${l.name}`, total: String(GIFT_WRAP_PRICE * l.quantity), tax_status: 'none' });
    if (l.giftCard) feeLines.push({ name: `Gift card: ${l.name}${l.giftCardNote ? ` ("${l.giftCardNote}")` : ''}`, total: String(GIFT_CARD_PRICE * l.quantity), tax_status: 'none' });
  }
  if (order.totals.discount > 0) {
    feeLines.push({ name: 'Bank deposit discount (5%)', total: String(-order.totals.discount), tax_status: 'none' });
  }

  const body = {
    status: isCod ? 'processing' : 'on-hold', // bank deposit waits for payment confirmation
    payment_method: isCod ? 'cod' : 'bacs',
    payment_method_title: isCod ? 'Cash on Delivery' : 'Bank Deposit',
    set_paid: false,
    billing: omitEmpty(billingAddress),
    shipping: omitEmpty(shippingAddress),
    customer_note: customer.notes,
    line_items: lineItems,
    fee_lines: feeLines,
    shipping_lines: [
      {
        method_id: 'flat_rate',
        method_title: order.deliverySpeed === 'express' ? 'Express Priority Dispatch (1-2 days)' : 'Standard Delivery (2-4 days)',
        total: String(order.totals.shipping),
      },
    ],
    meta_data: [
      { key: '_frontend_order_ref', value: ref },
      { key: '_order_source', value: 'bachapointe-frontend' },
      { key: '_delivery_speed', value: order.deliverySpeed },
    ],
  };

  try {
    const res = await fetch(`${STORE_URL}/wp-json/wc/v3/orders`, {
      method: 'POST',
      cache: 'no-store',
      headers: {
        'Content-Type': 'application/json',
        Authorization: authHeader,
      },
      body: JSON.stringify(body),
      redirect: 'error',
      signal: AbortSignal.timeout(WRITE_TIMEOUT_MS),
    });
    const data = (await res.json().catch(() => null)) as { id?: number; number?: string; total?: string; code?: string; message?: string } | null;
    if (!res.ok || !data?.id) {
      console.error('[orders] WooCommerce rejected the order:', res.status, data?.code ?? 'unknown', '-', (data?.message ?? '').slice(0, 200));
      return { ok: false, reason: `woocommerce_${res.status}` };
    }
    const total = Number(data.total);
    if (Number.isFinite(total) && total !== order.totals.total) {
      // Should never happen (amounts are sent explicitly); surfaced loudly so it is noticed.
      console.error(`[orders] total mismatch for ${ref}: WooCommerce ${total} vs site ${order.totals.total}`);
    }
    return { ok: true, id: data.id, number: String(data.number ?? data.id), total };
  } catch (err) {
    console.error('[orders] could not reach WooCommerce:', err instanceof Error ? err.name : 'unknown');
    return { ok: false, reason: 'unreachable' };
  }
}

// ---------------------------------------------------------------------------------------
// Newsletter
// ---------------------------------------------------------------------------------------

/**
 * Save a newsletter signup in WordPress (Tools > Newsletter subscribers), via the
 * "Bacha Pointe Storefront" must-use plugin. Authenticated with the same WordPress
 * application password used for orders, so the endpoint is not public. Never throws.
 */
export async function subscribeInWordPress(email: string): Promise<boolean> {
  const user = process.env.WC_API_USER;
  const password = process.env.WC_API_PASSWORD;
  if (!user || !password) return false;
  try {
    const res = await fetch(`${STORE_URL}/wp-json/bachapointe/v1/newsletter`, {
      method: 'POST',
      cache: 'no-store',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Basic ' + Buffer.from(`${user}:${password}`).toString('base64'),
      },
      body: JSON.stringify({ email, source: 'storefront-footer' }),
      redirect: 'error',
      signal: AbortSignal.timeout(ORDER_READ_TIMEOUT_MS),
    });
    if (!res.ok) console.error('[newsletter] WordPress rejected the signup:', res.status);
    return res.ok;
  } catch (err) {
    console.error('[newsletter] could not reach WordPress:', err instanceof Error ? err.name : 'unknown');
    return false;
  }
}
