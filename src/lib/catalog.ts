import type { Product } from '@/types';
import {
  TOP_SELLING_PRODUCTS,
  FLAT_50_OFFER_PRODUCTS,
  EXCLUSIVE_TOYS_PRODUCTS,
  NEWLY_ARRIVED_PRODUCTS,
} from '@/data/products';
import { MOCK_PRODUCTS } from '@/data/mockData';

/**
 * Canonical catalog used wherever a price or stock level must be trusted
 * (cart restore, order API). Never read prices from the browser.
 */
export const ALL_PRODUCTS: Product[] = [
  ...TOP_SELLING_PRODUCTS,
  ...FLAT_50_OFFER_PRODUCTS,
  ...EXCLUSIVE_TOYS_PRODUCTS,
  ...NEWLY_ARRIVED_PRODUCTS,
  ...MOCK_PRODUCTS,
];

const BY_ID = new Map<string, Product>();
for (const p of ALL_PRODUCTS) {
  const key = String(p.id);
  if (!BY_ID.has(key)) BY_ID.set(key, p);
}

export function findProductById(id: unknown): Product | undefined {
  if (typeof id !== 'string' && typeof id !== 'number') return undefined;
  return BY_ID.get(String(id));
}

/** Gift add-on prices; the single source of truth for cart and order API. */
export const GIFT_WRAP_PRICE = 250;
export const GIFT_CARD_PRICE = 200;

export const MAX_QTY_PER_LINE = 20;
export const MAX_GIFT_NOTE_LENGTH = 200;
