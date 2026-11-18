'use client';

import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { Product } from '@/types';
import { useLiveCatalog } from '@/context/LiveCatalogContext';
import {
  findProductById,
  GIFT_CARD_PRICE,
  GIFT_WRAP_PRICE,
  MAX_GIFT_NOTE_LENGTH,
  MAX_QTY_PER_LINE,
} from '@/lib/catalog';

export interface GiftOptions {
  giftWrap?: boolean;
  giftCard?: boolean;
  giftCardNote?: string;
  giftPrice?: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  giftOptions?: GiftOptions;
}

interface CartContextType {
  cartItems: CartItem[];
  isLoaded: boolean;
  addToCart: (product: Product, quantity?: number, giftOptions?: GiftOptions) => void;
  removeFromCart: (productId: string | number, itemIndex?: number) => void;
  updateQuantity: (productId: string | number, quantity: number, itemIndex?: number) => void;
  clearCart: () => void;
  totalQuantity: number;
  subtotal: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  openCart: () => void;
  closeCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const STORAGE_KEY = 'bachapointe_cart';
const MAX_LINES = 50;

const clampQty = (n: unknown) => {
  const q = Math.floor(Number(n));
  return Number.isFinite(q) ? Math.min(MAX_QTY_PER_LINE, Math.max(1, q)) : 1;
};

// eslint-disable-next-line no-control-regex
const cleanNote = (v: unknown) => (typeof v === 'string' ? v.replace(/[\u0000-\u001F\u007F<>]/g, '').trim().slice(0, MAX_GIFT_NOTE_LENGTH) : '');

/**
 * localStorage is editable by the visitor, so a saved cart is only treated as a
 * list of (id, quantity, gift flags). Names, images and PRICES are rebuilt from
 * the trusted catalog, and unknown or out-of-stock products are dropped.
 */
function sanitizeCart(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return [];
  const out: CartItem[] = [];
  for (const entry of raw.slice(0, MAX_LINES)) {
    if (!entry || typeof entry !== 'object') continue;
    const e = entry as { product?: { id?: unknown }; quantity?: unknown; giftOptions?: { giftWrap?: unknown; giftCard?: unknown; giftCardNote?: unknown } };
    const product = findProductById(e.product?.id);
    if (!product || product.stockStatus === 'outofstock') continue;
    const giftWrap = e.giftOptions?.giftWrap === true;
    const giftCard = e.giftOptions?.giftCard === true;
    out.push({
      product,
      quantity: clampQty(e.quantity),
      giftOptions:
        giftWrap || giftCard
          ? {
              giftWrap,
              giftCard,
              giftCardNote: giftCard ? cleanNote(e.giftOptions?.giftCardNote) : '',
              giftPrice: (giftWrap ? GIFT_WRAP_PRICE : 0) + (giftCard ? GIFT_CARD_PRICE : 0),
            }
          : undefined,
    });
  }
  return out;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const { apply } = useLiveCatalog();
  // The saved cart holds ids + quantities; the product data shown (and charged) is always the
  // current WooCommerce price/stock layered on top.
  const [savedItems, setCartItems] = useState<CartItem[]>([]);
  const cartItems = useMemo(() => savedItems.map(item => ({ ...item, product: apply(item.product) })), [savedItems, apply]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && saved.length < 500_000) {
        setCartItems(sanitizeCart(JSON.parse(saved)));
      }
    } catch {
      // Corrupt or blocked storage: start with an empty cart.
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save cart to localStorage ONLY after initial load is complete
  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedItems));
    } catch {
      // Storage full/blocked: the cart still works for this session.
    }
  }, [savedItems, isLoaded]);

  const addToCart = (
    product: Product,
    quantity: number = 1,
    giftOptions?: GiftOptions
  ) => {
    quantity = clampQty(quantity);
    const giftPrice =
      (giftOptions?.giftWrap ? GIFT_WRAP_PRICE : 0) + (giftOptions?.giftCard ? GIFT_CARD_PRICE : 0);

    const resolvedGiftOptions =
      giftOptions && (giftOptions.giftWrap || giftOptions.giftCard)
        ? {
            giftWrap: Boolean(giftOptions.giftWrap),
            giftCard: Boolean(giftOptions.giftCard),
            giftCardNote: giftOptions.giftCard ? cleanNote(giftOptions.giftCardNote) : '',
            giftPrice,
          }
        : undefined;

    setCartItems(prev => {
      const existingIndex = prev.findIndex(
        item =>
          item.product.id === product.id &&
          Boolean(item.giftOptions?.giftWrap) === Boolean(resolvedGiftOptions?.giftWrap) &&
          Boolean(item.giftOptions?.giftCard) === Boolean(resolvedGiftOptions?.giftCard) &&
          (item.giftOptions?.giftCardNote || '') === (resolvedGiftOptions?.giftCardNote || '')
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: clampQty(updated[existingIndex].quantity + quantity),
        };
        return updated;
      }
      return [...prev, { product, quantity, giftOptions: resolvedGiftOptions }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string | number, itemIndex?: number) => {
    setCartItems(prev =>
      prev.filter((item, idx) =>
        itemIndex !== undefined ? idx !== itemIndex : item.product.id !== productId
      )
    );
  };

  const updateQuantity = (
    productId: string | number,
    quantity: number,
    itemIndex?: number
  ) => {
    if (quantity <= 0) {
      removeFromCart(productId, itemIndex);
      return;
    }
    quantity = clampQty(quantity);
    setCartItems(prev =>
      prev.map((item, idx) => {
        if (itemIndex !== undefined) {
          return idx === itemIndex ? { ...item, quantity } : item;
        }
        return item.product.id === productId ? { ...item, quantity } : item;
      })
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const totalQuantity = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const subtotal = cartItems.reduce((acc, item) => {
    const itemGiftPrice = item.giftOptions?.giftPrice || 0;
    return acc + ((item.product.price || 0) + itemGiftPrice) * item.quantity;
  }, 0);

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        isLoaded,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalQuantity,
        subtotal,
        isCartOpen,
        setIsCartOpen,
        openCart,
        closeCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
