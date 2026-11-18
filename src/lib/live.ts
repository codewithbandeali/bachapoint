import type { Product } from '@/types';

/**
 * Live data from the WordPress/WooCommerce store for one product (compact: it is serialised
 * to the browser). Keys of a LiveOverlay are the frontend product ids.
 */
export interface LiveItem {
  /** current price in rupees */
  p: number;
  /** regular price when the product is on sale, otherwise null */
  c: number | null;
  /** in stock */
  s: boolean;
  /** WooCommerce product id */
  w: number;
}

export type LiveOverlay = Record<string, LiveItem>;

/**
 * Layers live WooCommerce price / sale price / stock / id over a catalogue product.
 * Pure and dependency-free so the server and the browser use the exact same rule.
 * Without live data (WordPress unreachable, product not in WooCommerce) the product is
 * returned untouched, i.e. the built-in data is the fallback.
 */
export function applyLive<T extends Product>(product: T, overlay: LiveOverlay | undefined): T {
  const live = overlay?.[String(product.id)];
  if (!live) return product;
  return {
    ...product,
    wcId: live.w,
    price: live.p,
    regularPrice: live.c ?? live.p,
    salePrice: live.c !== null ? live.p : null,
    compareAtPrice: live.c,
    onSale: live.c !== null,
    stockStatus: live.s ? 'instock' : 'outofstock',
  };
}
