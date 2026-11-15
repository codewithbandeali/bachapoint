'use client';

import Link from 'next/link';
import Image from 'next/image';
import SearchBar from './SearchBar';
import HeaderActions from './HeaderActions';

export default function DesktopHeader() {
  return (
    <div className="hidden w-full border-b border-[#EAEDEF] bg-white py-2.5 lg:block">
      <div className="extrokids-container flex items-center justify-between gap-8">
        {/* Bacha Pointe logo */}
        <Link href="/" aria-label="Bacha Pointe home" className="flex shrink-0 items-center pl-4 transition-transform duration-200 hover:scale-105">
          <Image
            src="/assets/images/bachapointe-logo-400.png"
            alt="Bacha Pointe"
            width={84}
            height={84}
            className="h-auto w-[70px] object-contain xl:w-[80px]"
          />
        </Link>

        {/* Search */}
        <div className="max-w-[720px] flex-1">
          <SearchBar />
        </div>

        {/* Account / Wishlist / Cart */}
        <div className="shrink-0">
          <HeaderActions />
        </div>
      </div>
    </div>
  );
}
