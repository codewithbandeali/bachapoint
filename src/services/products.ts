import { Product } from '@/types';
import { MOCK_PRODUCTS } from '@/data/mockData';

export interface GetProductsParams {
  category?: string;
  limit?: number;
  featured?: boolean;
  onSale?: boolean;
  search?: string;
}

/**
 * Product Service Architecture
 * Ready for WooCommerce REST API integration (e.g. GET /wp-json/wc/v3/products)
 */
export const productService = {
  async getProducts(params?: GetProductsParams): Promise<Product[]> {
    let result = [...MOCK_PRODUCTS];

    if (params?.category) {
      result = result.filter(p => p.category?.slug === params.category);
    }
    if (params?.onSale) {
      result = result.filter(p => p.onSale);
    }
    if (params?.search) {
      const q = params.search.toLowerCase();
      result = result.filter(p => p.name.toLowerCase().includes(q) || p.description?.toLowerCase().includes(q));
    }
    if (params?.limit) {
      result = result.slice(0, params.limit);
    }

    return result;
  },

  async getProductBySlug(slug: string): Promise<Product | null> {
    const product = MOCK_PRODUCTS.find(p => p.slug === slug);
    return product || null;
  },

  async getProductById(id: string | number): Promise<Product | null> {
    const product = MOCK_PRODUCTS.find(p => p.id === id || p.id === String(id));
    return product || null;
  },
};
