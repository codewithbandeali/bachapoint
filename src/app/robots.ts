import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // Private / transactional / thin pages are kept out of search results.
      disallow: ['/api/', '/cart', '/checkout', '/account', '/search', '/wishlist'],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
