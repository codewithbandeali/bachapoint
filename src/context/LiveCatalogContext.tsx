'use client';

import React, { createContext, useCallback, useContext, useMemo } from 'react';
import type { Product } from '@/types';
import { applyLive, type LiveOverlay } from '@/lib/live';

interface LiveCatalogContextType {
  /** Layer live WooCommerce price/stock over one product. */
  apply: <T extends Product>(product: T) => T;
  /** Same, for a list. */
  applyAll: <T extends Product>(products: readonly T[]) => T[];
}

const LiveCatalogContext = createContext<LiveCatalogContextType | undefined>(undefined);

/**
 * Hands the browser the live WooCommerce prices/stock fetched on the server, so the cart,
 * wishlist and search show the same numbers as the product pages (and as the order API).
 */
export function LiveCatalogProvider({ overlay, children }: { overlay: LiveOverlay; children: React.ReactNode }) {
  const apply = useCallback(<T extends Product>(product: T) => applyLive(product, overlay), [overlay]);
  const applyAll = useCallback(<T extends Product>(products: readonly T[]) => products.map(p => applyLive(p, overlay)), [overlay]);
  const value = useMemo(() => ({ apply, applyAll }), [apply, applyAll]);
  return <LiveCatalogContext.Provider value={value}>{children}</LiveCatalogContext.Provider>;
}

export function useLiveCatalog() {
  const ctx = useContext(LiveCatalogContext);
  if (!ctx) throw new Error('useLiveCatalog must be used within a LiveCatalogProvider');
  return ctx;
}
