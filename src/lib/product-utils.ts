import type { Product } from '@/types';

/** Whole-number discount percentage, or 0 when the product is not actually discounted. */
export function discountPercent(p: Pick<Product, 'price' | 'compareAtPrice'>): number {
  if (!p.compareAtPrice || p.compareAtPrice <= p.price) return 0;
  return Math.round(((p.compareAtPrice - p.price) / p.compareAtPrice) * 100);
}

/**
 * A "flash sale" is only real if it has a future end date. Without `saleEndsAt`
 * the product is just discounted, and only the "% off" badge is shown.
 */
export function isFlashSaleActive(p: Pick<Product, 'saleEndsAt'>, now: number = Date.now()): boolean {
  if (!p.saleEndsAt) return false;
  const end = Date.parse(p.saleEndsAt);
  return Number.isFinite(end) && end > now;
}

export const isInStock = (p: Pick<Product, 'stockStatus'>) => p.stockStatus === 'instock';

/** Stable sort: in-stock first, out-of-stock last. Never removes products. */
export function inStockFirst<T extends Pick<Product, 'stockStatus'>>(items: readonly T[]): T[] {
  return items
    .map((item, index) => ({ item, index }))
    .sort((a, b) => Number(!isInStock(a.item)) - Number(!isInStock(b.item)) || a.index - b.index)
    .map(({ item }) => item);
}

/** Highest real discount among products (0 if none are discounted). */
export function maxDiscount(items: readonly Pick<Product, 'price' | 'compareAtPrice'>[]): number {
  return items.reduce((max, p) => Math.max(max, discountPercent(p)), 0);
}

/** Lowest price among products (0 for an empty list). */
export function minPrice(items: readonly Pick<Product, 'price'>[]): number {
  return items.length ? Math.min(...items.map(p => p.price)) : 0;
}

export const formatRs = (n: number) => `Rs. ${n.toLocaleString('en-PK')}`;
