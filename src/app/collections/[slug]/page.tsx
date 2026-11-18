import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CollectionClient from '@/components/collections/CollectionClient';
import { getCollection } from '@/lib/collections';
import { withLive } from '@/lib/woocommerce';

// Lowercase words/numbers separated by single hyphens (e.g. "books-0-2-years"). Anything else is a real 404.
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function parseSlug(raw: string): string | null {
  let decoded: string;
  try {
    decoded = decodeURIComponent(raw).toLowerCase();
  } catch {
    return null;
  }
  return decoded.length <= 80 && SLUG_RE.test(decoded) ? decoded : null;
}

// Pre-render the curated collections; any other slug is still rendered on demand.
export function generateStaticParams() {
  return [
    'all', 'new-arrivals', 'newly-arrived', 'best-sellers', 'top-selling-toys',
    'sale', 'flat-50-offer', 'exclusive-toys', 'gifts', 'return-gift',
  ].map(slug => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const slug = parseSlug((await params).slug);
  if (!slug) return { title: 'Page not found', robots: { index: false, follow: false } };
  const collection = getCollection(slug);
  return {
    title: collection.title,
    description: collection.description,
    alternates: { canonical: `/collections/${slug}` },
  };
}

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const slug = parseSlug((await params).slug);
  if (!slug) notFound();
  const base = getCollection(slug);
  // Live WooCommerce price/stock layered on the collection's products.
  const collection = { ...base, products: await withLive(base.products) };
  return <CollectionClient slug={slug} collection={collection} />;
}
