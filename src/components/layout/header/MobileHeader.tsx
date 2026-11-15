'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Heart, Menu, PackageSearch, ShoppingCart } from 'lucide-react';
import SearchBar from './SearchBar';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';

interface MobileHeaderProps {
  onOpenMobileMenu: () => void;
  cartCount?: number;
}

const ICON_BTN =
  'relative flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#172033] transition-colors duration-150 hover:bg-[#F5F7FA]';

const BADGE =
  'absolute right-0.5 top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full px-1 text-xs font-extrabold leading-none text-white';

export default function MobileHeader({ onOpenMobileMenu }: MobileHeaderProps) {
  const { totalQuantity, openCart } = useCart();
  const { wishlistCount } = useWishlist();

  return (
    <div className="block lg:hidden">
      {/* Sticky top row: menu, logo, wishlist, account, cart (cart is always reachable) */}
      <div className="sticky top-0 z-40 w-full border-b border-[#EAEDEF] bg-white shadow-[0_2px_6px_rgba(20,30,50,.06)]">
        <div className="flex items-center gap-1 px-2 py-1.5">
          <button type="button" onClick={onOpenMobileMenu} className={ICON_BTN} aria-label="Open menu" aria-haspopup="dialog">
            <Menu className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
          </button>

          <Link href="/" aria-label="Bacha Pointe home" className="mr-auto flex items-center pl-3 px-1">
            <Image
              src="/assets/images/bachapointe-logo-400.png"
              alt="Bacha Pointe"
              width={54}
              height={54}
              className="h-[46px] w-[46px] object-contain"
            />
          </Link>

          <Link href="/wishlist" className={ICON_BTN} aria-label={`Wishlist${wishlistCount ? `, ${wishlistCount} items` : ''}`}>
            <Heart className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
            {wishlistCount > 0 && <span className={`${BADGE} bg-[#F52D91]`}>{wishlistCount}</span>}
          </Link>

          <Link href="/track-order" className={ICON_BTN} aria-label="Track order">
            <PackageSearch className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
          </Link>

          <button type="button" onClick={openCart} className={ICON_BTN} aria-label={`Cart${totalQuantity ? `, ${totalQuantity} items` : ''}`}>
            <ShoppingCart className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
            {totalQuantity > 0 && <span className={`${BADGE} bg-[#E94343]`}>{totalQuantity}</span>}
          </button>
        </div>
      </div>

      {/* Search sits in its own full-width row (Design.md §10) */}
      <div className="w-full border-b border-[#EAEDEF] bg-white px-3 py-2.5">
        <SearchBar />
      </div>
    </div>
  );
}
