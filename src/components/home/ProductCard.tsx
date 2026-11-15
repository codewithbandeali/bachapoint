import Link from 'next/link';
import { getImageProps } from 'next/image';
import { Product } from '@/types';
import { discountPercent as calcDiscount, isFlashSaleActive } from '@/lib/product-utils';
import { AddToCartButton, WishlistButton } from './ProductCardActions';

interface ProductCardProps {
  product: Product;
  /** Render the second (hover) image. Off for the homepage carousels to keep the DOM and HTML light. */
  hoverSwap?: boolean;
  /** First-row cards on listing pages: load eagerly at high priority (they are the LCP candidates). */
  eager?: boolean;
}

const rs = (n: number) => `Rs. ${n.toLocaleString('en-PK')}`;

const IMAGE_SIZES = '(min-width: 1280px) 260px, (min-width: 768px) 220px, 180px';

/**
 * Plain <img> built with next/image's optimiser (srcset, AVIF/WebP, lazy-loading). It is
 * deliberately not the <Image> component: that is a client component and would hydrate once
 * per image. Static markup costs nothing at runtime.
 */
function CardImage({ src, className, eager = false }: { src: string; className: string; eager?: boolean }) {
  const { props } = getImageProps({ src, alt: '', fill: true, sizes: IMAGE_SIZES, priority: eager });
  // eslint-disable-next-line @next/next/no-img-element
  return <img {...props} className={className} />;
}

/**
 * Server component. Only the wishlist and add-to-cart buttons are client islands
 * (see ProductCardActions); the hover image swap is pure CSS.
 */
export default function ProductCard({ product, hoverSwap = true, eager = false }: ProductCardProps) {
  const hoverImage = hoverSwap ? product.hoverImage : undefined;
  const isOutOfStock = product.stockStatus === 'outofstock';
  const productUrl = `/products/${product.slug || product.id}`;

  const discountPct = calcDiscount(product);
  const hasDiscount = discountPct > 0;

  // Badge priority follows Design.md §20: only show a status that is accurate.
  const badge = isOutOfStock
    ? { label: 'Out of stock', cls: 'bg-[#687386] text-white' }
    : hasDiscount
      ? { label: `${discountPct}% off`, cls: 'bg-[#E94343] text-white' }
      : product.badge
        ? { label: product.badge, cls: 'bg-[#1877C9] text-white' }
        : null;

  const dim = isOutOfStock ? ' opacity-60' : '';

  return (
    <div className="product-item group relative flex h-full w-full flex-col justify-between rounded-[12px] border border-[#EAEDEF] bg-white p-2.5 sm:p-3 shadow-[0_2px_6px_rgba(20,30,50,.06)] transition-all duration-200 hover:-translate-y-[3px] hover:border-[#F6B900]/60 hover:shadow-[0_8px_24px_rgba(20,30,50,.10)]">
      <div className="flex flex-1 flex-col">
        {/* Media */}
        <div className="relative mb-3 aspect-square w-full shrink-0 overflow-hidden rounded-[8px] bg-[#FAFBFC]">
          {badge && (
            <span
              className={`absolute left-2 top-2 z-10 rounded-full px-2.5 py-[3px] text-xs font-extrabold leading-tight tracking-wide ${badge.cls}`}
            >
              {badge.label}
            </span>
          )}

          <WishlistButton productId={product.id} name={product.name} />

          <Link href={productUrl} className="relative block h-full w-full" tabIndex={-1} aria-hidden="true">
            <CardImage
              eager={eager}
              src={product.image.src}
              className={`absolute inset-0 h-full w-full object-contain p-2 transition-opacity duration-200 ${
                hoverImage ? 'group-hover:opacity-0' : ''
              }${dim}`}
            />
            {/* Touch devices have no hover, so the second image is never rendered or fetched there. */}
            {hoverImage && (
              <CardImage
                src={hoverImage.src}
                className="absolute inset-0 hidden h-full w-full object-contain p-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100 [@media(hover:hover)]:block"
              />
            )}
          </Link>
        </div>

        {/* Info */}
        <div className="flex flex-1 flex-col px-0.5">
          <Link
            href={productUrl}
            title={product.name}
            className="mb-2 line-clamp-2 min-h-[2.8em] text-[14px] font-semibold leading-[1.4] text-[#172033] transition-colors duration-150 hover:text-[#B98200]"
          >
            {product.name}
          </Link>

          <div className="mt-auto flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span className="text-[16px] font-extrabold text-[#172033]">{rs(product.price)}</span>
            {hasDiscount && (
              <span className="text-[12px] text-[#687386] line-through">{rs(product.compareAtPrice!)}</span>
            )}
          </div>
          {/* Fixed-height slot keeps price rows aligned across a row of cards */}
          <p className="mt-1 min-h-[16px] text-xs font-extrabold uppercase leading-[16px] tracking-wide text-[#C9196C]">
            {isFlashSaleActive(product) && !isOutOfStock ? 'Flash sale price' : ''}
          </p>
        </div>
      </div>

      {/* Action */}
      <div className="mt-3 shrink-0">
        {isOutOfStock ? (
          <button
            disabled
            className="flex h-10 w-full cursor-not-allowed items-center justify-center rounded-full bg-[#EAEDEF] text-[13px] font-extrabold text-[#687386]"
          >
            Out of stock
          </button>
        ) : (
          <AddToCartButton productId={product.id} />
        )}
      </div>
    </div>
  );
}
