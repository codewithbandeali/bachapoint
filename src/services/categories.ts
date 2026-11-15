import { Category } from '@/types';
import { MOCK_CATEGORIES } from '@/data/mockData';

/**
 * Category Service Architecture
 * Ready for WooCommerce REST API integration (e.g. GET /wp-json/wc/v3/products/categories)
 */
export const categoryService = {
  async getCategories(): Promise<Category[]> {
    return MOCK_CATEGORIES;
  },

  async getCategoryBySlug(slug: string): Promise<Category | null> {
    const category = MOCK_CATEGORIES.find(c => c.slug === slug);
    return category || null;
  },
};
