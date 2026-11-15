import type { MetadataRoute } from 'next';
import { absoluteUrl, STATIC_PAGES } from '@/lib/site';
import { ALL_PRODUCTS } from '@/lib/catalog';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = STATIC_PAGES.map(p => ({
    url: absoluteUrl(p.path),
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }));

  const seen = new Set<string>();
  const products: MetadataRoute.Sitemap = [];
  for (const p of ALL_PRODUCTS) {
    const slug = p.slug || String(p.id);
    if (seen.has(slug)) continue;
    seen.add(slug);
    products.push({ url: absoluteUrl(`/products/${encodeURIComponent(slug)}`), changeFrequency: 'weekly', priority: 0.7 });
  }

  return [...pages, ...products];
}
