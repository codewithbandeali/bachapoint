'use client';

import { useState, memo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, ShoppingCart } from 'lucide-react';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { discountPercent as calcDiscount, isFlashSaleActive } from '@/lib/product-utils';

interface ProductCardProps {
  product: Product;
}

const rs = (n: number) => `Rs. ${n.toLocaleString('en-PK')}`;

function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const isOutOfStock = product.stockStatus === 'outofstock';
  const inWishlist = isInWishlist(product.id);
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

  return (
    <div
      className="product-item group relative flex h-full w-full flex-col justify-between rounded-[12px] border border-[#EAEDEF] bg-white p-2.5 sm:p-3 shadow-[0_2px_6px_rgba(20,30,50,.06)] transition-all duration-200 hover:-translate-y-[3px] hover:border-[#F6B900]/60 hover:shadow-[0_8px_24px_rgba(20,30,50,.10)]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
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

          <button
            type="button"
            onClick={() => toggleWishlist(product)}
            aria-label={inWishlist ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
            aria-pressed={inWishlist}
            className={`absolute right-2 top-2 z-10 flex h-9 w-9 items-center justify-center rounded-full border shadow-sm transition-all duration-150 ${
              inWishlist
                ? 'border-[#F52D91] bg-[#F52D91] text-white'
                : 'border-[#EAEDEF] bg-white text-[#172033] hover:border-[#F52D91] hover:text-[#F52D91]'
            }`}
          >
            <Heart className={`h-[18px] w-[18px] ${inWishlist ? 'fill-current' : ''}`} strokeWidth={2} aria-hidden="true" />
          </button>

          <Link href={productUrl} className="relative block h-full w-full" tabIndex={-1} aria-hidden="true">
            <Image
              src={product.image.src}
              alt=""
              fill
              className={`object-contain p-2 transition-opacity duration-200 ${
                isHovered && product.hoverImage ? 'opacity-0' : 'opacity-100'
              } ${isOutOfStock ? 'opacity-60' : ''}`}
              sizes="(min-width: 1280px) 260px, (min-width: 768px) 220px, 180px"
            />
            {product.hoverImage && (
              <Image
                src={product.hoverImage.src}
                alt=""
                fill
                loading="lazy"
                className={`object-contain p-2 transition-opacity duration-200 ${isHovered ? 'opacity-100' : 'opacity-0'}`}
                sizes="(min-width: 1280px) 260px, (min-width: 768px) 220px, 180px"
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
          <button
            type="button"
            onClick={() => addToCart(product)}
            className="flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F6B900] text-[13px] font-extrabold text-[#172033] transition-colors duration-150 hover:bg-[#E5A900] active:bg-[#CC9700]"
          >
            <ShoppingCart className="h-4 w-4" strokeWidth={2.25} aria-hidden="true" />
            Add to cart
          </button>
        )}
      </div>
    </div>
  );
}

export default memo(ProductCard);
