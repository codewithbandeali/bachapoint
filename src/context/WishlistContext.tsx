'use client';

import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { Product } from '@/types';
import { useLiveCatalog } from '@/context/LiveCatalogContext';
import { findProductById } from '@/lib/catalog';

interface WishlistContextType {
  wishlistIds: (string | number)[];
  wishlistProducts: Product[];
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string | number) => boolean;
  wishlistCount: number;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

const STORAGE_KEY = 'bachapointe_wishlist';
const MAX_ITEMS = 100;

/** Saved data is editable by the user, so only product ids are trusted: products are rebuilt from the catalog. */
function sanitizeWishlist(raw: unknown): Product[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const out: Product[] = [];
  for (const entry of raw.slice(0, MAX_ITEMS)) {
    const id = entry && typeof entry === 'object' ? (entry as { id?: unknown }).id : undefined;
    const product = findProductById(id);
    if (product && !seen.has(String(product.id))) {
      seen.add(String(product.id));
      out.push(product);
    }
  }
  return out;
}

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const { applyAll } = useLiveCatalog();
  const [savedProducts, setWishlistProducts] = useState<Product[]>([]);
  const wishlistProducts = useMemo(() => applyAll(savedProducts), [savedProducts, applyAll]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && saved.length < 500_000) {
        setWishlistProducts(sanitizeWishlist(JSON.parse(saved)));
      }
    } catch {
      // Corrupt or blocked storage: start with an empty wishlist.
    } finally {
      setIsLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!isLoaded) return; // never overwrite saved data before it has been read
    try {
      // Persist ids only; there is no reason to store (or trust) full product objects.
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedProducts.map(p => ({ id: p.id }))));
    } catch {
      // Storage full/blocked: wishlist still works for this session.
    }
  }, [savedProducts, isLoaded]);

  const toggleWishlist = (product: Product) => {
    setWishlistProducts(prev => {
      const exists = prev.some(p => p.id === product.id);
      if (exists) {
        return prev.filter(p => p.id !== product.id);
      }
      return prev.length >= MAX_ITEMS ? prev : [...prev, product];
    });
  };

  const isInWishlist = (productId: string | number) => {
    return wishlistProducts.some(p => p.id === productId);
  };

  const wishlistIds = wishlistProducts.map(p => p.id);
  const wishlistCount = wishlistProducts.length;

  return (
    <WishlistContext.Provider
      value={{
        wishlistIds,
        wishlistProducts,
        toggleWishlist,
        isInWishlist,
        wishlistCount,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
}
