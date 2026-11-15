'use client';

import React from 'react';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ProductCard from '@/components/home/ProductCard';
import { useWishlist } from '@/context/WishlistContext';

export default function WishlistPage() {
  const { wishlistProducts } = useWishlist();

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />

      <main className="flex-1 bg-[#FAFBFC] pb-14 pt-4 md:pt-6">
        <div className="extrokids-container">
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-[14px] text-[#515B6B]">
            <Link href="/" className="hover:text-[#B98200] hover:underline">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="font-semibold text-[#172033]">My wishlist</span>
          </nav>

          <div className="mb-6 rounded-[20px] bg-gradient-to-r from-[#FFE5F1] via-[#F2E8FF] to-[#E4F5FF] px-6 py-6 md:px-10 md:py-8">
            <h1 className="font-poppins text-[28px] font-extrabold leading-tight text-[#172033] md:text-[36px]">
              My wishlist ({wishlistProducts.length})
            </h1>
            <p className="mt-1 text-[16px] text-[#515B6B]">Your saved favourites, ready whenever you are.</p>
          </div>

          {wishlistProducts.length === 0 ? (
            <div className="mx-auto max-w-lg rounded-[16px] border border-[#EAEDEF] bg-white p-10 text-center shadow-[0_2px_6px_rgba(20,30,50,.06)] md:p-12">
              <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#FFE5F1] text-[#F52D91]">
                <Heart className="h-10 w-10" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <h2 className="mt-5 font-poppins text-[22px] font-bold text-[#172033]">Your wishlist is empty</h2>
              <p className="mx-auto mt-2 max-w-sm text-[15px] text-[#515B6B]">
                Tap the heart on any product to save it here. Your wishlist is kept on this device.
              </p>
              <Link href="/collections/all" className="btn-yellow mt-6 h-12 px-8">
                Explore products
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-4 xl:grid-cols-5">
              {wishlistProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
