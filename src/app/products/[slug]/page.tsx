import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProductDetailClient from '@/components/product/ProductDetailClient';
import {
  TOP_SELLING_PRODUCTS,
  FLAT_50_OFFER_PRODUCTS,
  EXCLUSIVE_TOYS_PRODUCTS,
  NEWLY_ARRIVED_PRODUCTS,
} from '@/data/products';
import { Product } from '@/types';
import { SITE_NAME, SITE_URL } from '@/lib/site';
import { getLiveOverlay } from '@/lib/woocommerce';
import { applyLive } from '@/lib/live';

const allProducts: Product[] = [
  ...TOP_SELLING_PRODUCTS,
  ...FLAT_50_OFFER_PRODUCTS,
  ...EXCLUSIVE_TOYS_PRODUCTS,
  ...NEWLY_ARRIVED_PRODUCTS,
];

// Pre-render every product page at build time (the catalogue is static), so product
// pages are served as ready-made HTML instead of being rendered on each request.
export function generateStaticParams() {
  const seen = new Set<string>();
  const params: { slug: string }[] = [];
  for (const p of allProducts) {
    const slug = p.slug || String(p.id);
    if (!seen.has(slug)) {
      seen.add(slug);
      params.push({ slug });
    }
  }
  return params;
}

function getProductBySlug(rawSlug: string): Product | undefined {
  const slug = decodeURIComponent(rawSlug);
  return allProducts.find(
    p => p.slug === slug || p.slug === rawSlug || p.id === slug || p.id === rawSlug
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: 'Product Not Found',
      robots: { index: false, follow: false },
    };
  }

  const title = product.name;
  const description =
    product.shortDescription ||
    product.description ||
    `Shop ${product.name} at ${SITE_NAME}. Premium children toys, educational games, and learning kits in Pakistan.`;

  const canonicalPath = `/products/${product.slug || product.id}`;
  const imageUrl = product.image?.src
    ? product.image.src.startsWith('http')
      ? product.image.src
      : `${SITE_URL}${product.image.src}`
    : undefined;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}${canonicalPath}`,
      images: imageUrl
        ? [
            {
              url: imageUrl,
              alt: product.image?.alt || product.name,
            },
          ]
        : [],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: imageUrl ? [imageUrl] : [],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const baseProduct = getProductBySlug(slug);

  if (!baseProduct) {
    notFound();
  }

  // Live WooCommerce price / sale price / stock on top of the built-in product data.
  const overlay = await getLiveOverlay();
  const product = applyLive(baseProduct, overlay);

  // Schema.org Product structured data (factual data only; no fabricated ratings or fake reviews)
  const productImageUrl = product.image?.src
    ? product.image.src.startsWith('http')
      ? product.image.src
      : `${SITE_URL}${product.image.src}`
    : undefined;

  const productCanonicalUrl = `${SITE_URL}/products/${product.slug || product.id}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    ...(productImageUrl ? { image: [productImageUrl] } : {}),
    description:
      product.shortDescription ||
      product.description ||
      `Buy ${product.name} from ${SITE_NAME} online toy store.`,
    ...(product.sku ? { sku: product.sku } : {}),
    brand: {
      '@type': 'Brand',
      name: product.vendor || SITE_NAME,
    },
    offers: {
      '@type': 'Offer',
      price: product.price,
      priceCurrency: 'PKR',
      availability:
        product.stockStatus === 'instock'
          ? 'https://schema.org/InStock'
          : 'https://schema.org/OutOfStock',
      url: productCanonicalUrl,
    },
  };

  // Safe JSON-LD serialization avoiding XSS/script injection risks
  const serializedJsonLd = JSON.stringify(jsonLd).replace(/</g, '\\u003c');

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializedJsonLd }}
      />
      <ProductDetailClient
        product={product}
        relatedProducts={allProducts.filter(p => p.id !== product.id).slice(0, 4).map(p => applyLive(p, overlay))}
      />
    </>
  );
}
