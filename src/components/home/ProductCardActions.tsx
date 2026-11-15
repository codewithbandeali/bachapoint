'use client';

import { Heart, ShoppingCart } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { findProductById } from '@/lib/catalog';

/**
 * The only interactive (client) parts of a product card. Everything else on the card is
 * server-rendered markup that never hydrates, which keeps the homepage's ~50 cards cheap.
 * Islands receive just an id and look the product up in the trusted catalogue, so the full
 * product object is not serialised into the page once per button.
 */

export function WishlistButton({ productId, name }: { productId: string | number; name: string }) {
  const { toggleWishlist, isInWishlist } = useWishlist();
  const inWishlist = isInWishlist(productId);

  return (
    <button
      type="button"
      onClick={() => {
        const product = findProductById(productId);
        if (product) toggleWishlist(product);
      }}
      aria-label={inWishlist ? `Remove ${name} from wishlist` : `Add ${name} to wishlist`}
      aria-pressed={inWishlist}
      className={`absolute right-2 top-2 z-10 flex h-9 w-9 items-center justify-center rounded-full border shadow-sm transition-all duration-150 ${
        inWishlist
          ? 'border-[#F52D91] bg-[#F52D91] text-white'
          : 'border-[#EAEDEF] bg-white text-[#172033] hover:border-[#F52D91] hover:text-[#F52D91]'
      }`}
    >
      <Heart className={`h-[18px] w-[18px] ${inWishlist ? 'fill-current' : ''}`} strokeWidth={2} aria-hidden="true" />
    </button>
  );
}

export function AddToCartButton({ productId }: { productId: string | number }) {
  const { addToCart } = useCart();

  return (
    <button
      type="button"
      onClick={() => {
        const product = findProductById(productId);
        if (product) addToCart(product);
      }}
      className="flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F6B900] text-[13px] font-extrabold text-[#172033] transition-colors duration-150 hover:bg-[#E5A900] active:bg-[#CC9700]"
    >
      <ShoppingCart className="h-4 w-4" strokeWidth={2.25} aria-hidden="true" />
      Add to cart
    </button>
  );
}
