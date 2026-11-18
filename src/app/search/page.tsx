'use client';

import React, { use, useMemo } from 'react';
import Link from 'next/link';
import { SearchX } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ProductCard from '@/components/home/ProductCard';
import { ALL_PRODUCTS } from '@/lib/catalog';
import { inStockFirst } from '@/lib/product-utils';
import { useLiveCatalog } from '@/context/LiveCatalogContext';

const MAX_QUERY_LENGTH = 100;

export default function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  const resolvedParams = use(searchParams);
  const { applyAll } = useLiveCatalog();

  // ?q can arrive as an array (?q=a&q=b): always normalise to a bounded string.
  const rawQuery = Array.isArray(resolvedParams.q) ? resolvedParams.q[0] : resolvedParams.q;
  const query = (typeof rawQuery === 'string' ? rawQuery : '').trim().slice(0, MAX_QUERY_LENGTH);

  const searchResults = useMemo(() => {
    const seen = new Set<string>();
    const unique = applyAll(ALL_PRODUCTS.filter(p => (seen.has(String(p.id)) ? false : (seen.add(String(p.id)), true))));
    if (!query) return inStockFirst(unique);
    const q = query.toLowerCase();
    // In-stock matches first; out-of-stock ones are kept but pushed to the end.
    return inStockFirst(unique.filter(p => p.name.toLowerCase().includes(q) || p.sku?.toLowerCase().includes(q)));
  }, [query, applyAll]);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />

      <main className="flex-1 bg-[#FAFBFC] pb-14 pt-4 md:pt-6">
        <div className="extrokids-container">
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-[14px] text-[#515B6B]">
            <Link href="/" className="hover:text-[#B98200] hover:underline">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="font-semibold text-[#172033]">Search results</span>
          </nav>

          <h1 className="font-poppins text-[28px] font-bold text-[#172033] md:text-[34px]">Search results</h1>
          <div className="mb-3 mt-2 h-1 w-12 rounded-full bg-[#F6B900]" />
          <p className="mb-8 text-[15px] text-[#515B6B]" role="status">
            {query
              ? `Found ${searchResults.length} ${searchResults.length === 1 ? 'result' : 'results'} for "${query}"`
              : `Showing all ${searchResults.length} products`}
          </p>

          {searchResults.length === 0 ? (
            <div className="mx-auto max-w-lg rounded-[16px] border border-[#EAEDEF] bg-white p-10 text-center shadow-[0_2px_6px_rgba(20,30,50,.06)] md:p-12">
              <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#E4F5FF] text-[#1877C9]">
                <SearchX className="h-10 w-10" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <h2 className="mt-5 font-poppins text-[22px] font-bold text-[#172033]">No matching products</h2>
              <p className="mx-auto mt-2 max-w-sm text-[15px] text-[#515B6B]">
                Check the spelling or try a more general word, like &ldquo;wooden&rdquo;, &ldquo;puzzle&rdquo; or &ldquo;board&rdquo;.
              </p>
              <Link href="/collections/all" className="btn-yellow mt-6 h-12 px-8">
                Browse all collections
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-4 xl:grid-cols-5">
              {searchResults.map(product => (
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
