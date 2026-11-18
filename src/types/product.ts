export interface ProductImage {
  id: string | number;
  src: string;
  alt: string;
}

export interface Price {
  amount: number;
  currency: string;
  formatted: string;
}

export interface CategorySummary {
  id: string | number;
  name: string;
  slug: string;
}

export interface Product {
  id: string | number;
  name: string;
  slug: string;
  description?: string;
  shortDescription?: string;
  price: number;
  regularPrice: number;
  salePrice?: number | null;
  compareAtPrice?: number | null;
  onSale: boolean;
  isFlashSale?: boolean;
  /** ISO date. A flash-sale label is only shown while this is in the future. */
  saleEndsAt?: string;
  image: ProductImage;
  hoverImage?: ProductImage;
  gallery?: ProductImage[];
  category?: CategorySummary;
  categories?: CategorySummary[];
  stockStatus: 'instock' | 'outofstock' | 'onbackorder';
  stockQuantity?: number | null;
  rating: number;
  reviewCount: number;
  discountPercentage?: number | null;
  sku?: string;
  isNew?: boolean;
  vendor?: string;
  /** WooCommerce product id, filled in from the live WordPress catalogue when it is reachable. */
  wcId?: number;
  badge?: string;
  /** Optional tags used by collection filters; filters stay hidden until products carry them. */
  ageGroups?: ('infant' | 'toddler' | 'pre-schooler' | 'school-aged' | 'adolescent')[];
  collections?: string[];
}


