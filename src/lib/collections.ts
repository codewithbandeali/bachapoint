import type { Product } from '@/types';
import {
  TOP_SELLING_PRODUCTS,
  FLAT_50_OFFER_PRODUCTS,
  EXCLUSIVE_TOYS_PRODUCTS,
  NEWLY_ARRIVED_PRODUCTS,
} from '@/data/products';
import { discountPercent } from '@/lib/product-utils';

export type SortKey = 'featured' | 'price-low' | 'price-high' | 'title-asc' | 'title-desc' | 'discount';

export const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-low', label: 'Price, low to high' },
  { value: 'price-high', label: 'Price, high to low' },
  { value: 'discount', label: 'Biggest discount' },
  { value: 'title-asc', label: 'Alphabetically, A-Z' },
  { value: 'title-desc', label: 'Alphabetically, Z-A' },
];

export const BUDGET_BANDS = [
  { id: '0-500', label: 'Under Rs. 500', min: 0, max: 500 },
  { id: '500-1000', label: 'Rs. 500 - 1,000', min: 500, max: 1000 },
  { id: '1000-2500', label: 'Rs. 1,000 - 2,500', min: 1000, max: 2500 },
  { id: '2500-up', label: 'Rs. 2,500 & above', min: 2500, max: Infinity },
] as const;

export interface CollectionDef {
  slug: string;
  title: string;
  description: string;
  products: Product[];
  defaultSort: SortKey;
  /** Show "Shop by budget" chips (gifts). */
  budgetChips?: boolean;
}

function unique(list: Product[]): Product[] {
  const seen = new Set<string>();
  return list.filter(p => (seen.has(String(p.id)) ? false : (seen.add(String(p.id)), true)));
}

/** Every product once, in the order the sections are curated. */
export const ALL_UNIQUE: Product[] = unique([
  ...TOP_SELLING_PRODUCTS,
  ...NEWLY_ARRIVED_PRODUCTS,
  ...EXCLUSIVE_TOYS_PRODUCTS,
  ...FLAT_50_OFFER_PRODUCTS,
]);

const titleFromSlug = (slug: string) => slug.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

const AGE_SLUGS: Record<string, NonNullable<Product['ageGroups']>[number]> = {
  'age-infant': 'infant', 'toys-for-infant': 'infant',
  'age-toddler': 'toddler', 'toys-for-toddler': 'toddler',
  'age-pre-schooler': 'pre-schooler', 'toys-for-pre-schooler': 'pre-schooler',
  'age-school-aged': 'school-aged', 'toys-for-school-aged': 'school-aged',
  'age-adolescent': 'adolescent', 'toys-for-adolescent': 'adolescent',
};

/**
 * Which products belong to a collection.
 *
 * Products currently carry no category/age/date data, so only the curated homepage
 * sections and the offer-based collections can be filled honestly. Once products are
 * tagged (`collections`, `ageGroups`), tagged products are used automatically.
 */
export function getCollection(rawSlug: string): CollectionDef {
  const slug = rawSlug.toLowerCase();

  const curated: Record<string, Omit<CollectionDef, 'slug'>> = {
    all: { title: 'All toys', description: 'Browse every toy, game and learning kit in the store.', products: ALL_UNIQUE, defaultSort: 'featured' },
    'new-arrivals': { title: 'New arrivals', description: 'The latest toys, games and learning kits, freshly added to the store.', products: NEWLY_ARRIVED_PRODUCTS, defaultSort: 'featured' },
    'newly-arrived': { title: 'New arrivals', description: 'The latest toys, games and learning kits, freshly added to the store.', products: NEWLY_ARRIVED_PRODUCTS, defaultSort: 'featured' },
    'best-sellers': { title: 'Best sellers', description: 'Our most popular toys and games, loved by families.', products: TOP_SELLING_PRODUCTS, defaultSort: 'featured' },
    'top-selling-toys': { title: 'Top selling toys', description: 'Our most popular toys and games, loved by families.', products: TOP_SELLING_PRODUCTS, defaultSort: 'featured' },
    sale: { title: 'Sale', description: 'Toys, games and learning kits at a discount. The biggest savings come first.', products: ALL_UNIQUE.filter(p => discountPercent(p) > 0), defaultSort: 'discount' },
    'flat-50-offer': { title: 'Special offers', description: 'Wooden learning boards and more at special prices.', products: FLAT_50_OFFER_PRODUCTS, defaultSort: 'discount' },
    'exclusive-toys': { title: 'Exclusive toys', description: 'Exclusive toys and learning kits you will not find everywhere.', products: EXCLUSIVE_TOYS_PRODUCTS, defaultSort: 'featured' },
    gifts: { title: 'Gifts', description: 'Find the perfect gift for any child, whatever your budget.', products: ALL_UNIQUE, defaultSort: 'featured', budgetChips: true },
    'return-gift': { title: 'Return gifts', description: 'Find the perfect return gift, whatever your budget.', products: ALL_UNIQUE, defaultSort: 'featured', budgetChips: true },
  };

  if (curated[slug]) return { slug, ...curated[slug] };

  // Tag-driven collections (activate automatically once products carry tags).
  const age = AGE_SLUGS[slug];
  if (age) {
    const tagged = ALL_UNIQUE.filter(p => p.ageGroups?.includes(age));
    if (tagged.length) return { slug, title: titleFromSlug(slug), description: `Toys and games for ${titleFromSlug(slug).toLowerCase()}.`, products: tagged, defaultSort: 'featured' };
  }
  const tagged = ALL_UNIQUE.filter(p => p.collections?.includes(slug));
  if (tagged.length) return { slug, title: titleFromSlug(slug), description: `Shop ${titleFromSlug(slug).toLowerCase()} at Bacha Pointe.`, products: tagged, defaultSort: 'featured' };

  // Fallback: the whole catalogue (the existing behaviour for every other category link).
  return {
    slug,
    title: titleFromSlug(slug) || 'All toys',
    description: `Shop ${titleFromSlug(slug).toLowerCase()} at Bacha Pointe: toys, educational games, books and craft supplies for children.`,
    products: ALL_UNIQUE,
    defaultSort: 'featured',
  };
}
