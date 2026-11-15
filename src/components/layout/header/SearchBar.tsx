'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { TOP_SELLING_PRODUCTS } from '@/data/products';
import { inStockFirst } from '@/lib/product-utils';

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  // Suggestions list in-stock products first.
  const filteredProducts = query.trim()
    ? inStockFirst(TOP_SELLING_PRODUCTS.filter(p => p.name.toLowerCase().includes(query.toLowerCase())))
    : inStockFirst(TOP_SELLING_PRODUCTS).slice(0, 3);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      setIsOpen(false);
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <div ref={containerRef} className="relative w-full">
      <form
        onSubmit={handleSearchSubmit}
        role="search"
        className="relative flex items-center overflow-hidden rounded-[8px] border border-[#DCE1E8] bg-[#F5F7FA] transition-colors focus-within:border-[#1877C9] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#1877C9]/25"
      >
        <input
          type="search"
          value={query}
          onChange={e => setQuery(e.target.value.slice(0, 100))}
          onFocus={() => setIsOpen(true)}
          placeholder="Search for toys, books and more..."
          aria-label="Search the store"
          maxLength={100}
          className="h-[46px] w-full bg-transparent px-4 text-[15px] text-[#172033] placeholder-[#687386] focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Search"
          className="flex h-[46px] w-[52px] shrink-0 cursor-pointer items-center justify-center bg-[#F6B900] transition-colors duration-150 hover:bg-[#E5A900]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 512 512"
            className="h-[20px] w-[20px] fill-[#172033]"
          >
            <path d="M495,466.2L377.2,348.4c29.2-35.6,46.8-81.2,46.8-130.9C424,103.5,331.5,11,217.5,11C103.4,11,11,103.5,11,217.5 S103.4,424,217.5,424c49.7,0,95.2-17.5,130.8-46.7L466.1,495c8,8,20.9,8,28.9,0C503,487.1,503,474.1,495,466.2z M217.5,382.9 C126.2,382.9,52,308.7,52,217.5S126.2,52,217.5,52C308.7,52,383,126.3,383,217.5S308.7,382.9,217.5,382.9z" />
          </svg>
        </button>
      </form>

      {/* Predictive Search Popup Dropdown */}
      {isOpen && (
        <div className="absolute left-0 top-[calc(100%+8px)] z-50 w-full max-w-[632px] rounded-[12px] border border-[#EAEDEF] bg-white p-4 shadow-[0_4px_12px_rgba(20,30,50,.08)]">
          <div className="mb-3 flex items-center justify-between border-b border-[#EAEDEF] pb-2 text-[13px] font-extrabold text-[#172033]">
            <span>{query.trim() ? 'Search Suggestions' : 'Popular Products'}</span>
            {query.trim() && (
              <button
                type="button"
                onClick={handleSearchSubmit}
                className="text-xs text-[#00a9df] hover:underline cursor-pointer"
              >
                View all results →
              </button>
            )}
          </div>
          {filteredProducts.length > 0 ? (
            <div className="space-y-3">
              {filteredProducts.map(product => (
                <Link
                  key={product.id}
                  href={`/products/${product.slug || product.id}`}
                  onClick={() => setIsOpen(false)}
                  className="group flex cursor-pointer items-center gap-3 rounded-[8px] p-2 transition hover:bg-[#F5F7FA]"
                >
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-[8px] border border-[#EAEDEF] bg-[#FAFBFC]">
                    <Image
                      src={product.image.src}
                      alt={product.name}
                      fill
                      sizes="48px"
                      className="object-contain p-1"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="truncate text-[14px] font-semibold text-[#172033] group-hover:text-[#B98200]">
                      {product.name}
                    </p>
                    <p className="text-[14px] font-extrabold text-[#172033]">
                      Rs. {product.price.toLocaleString('en-PK')}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-xs text-[#969696] py-2">No matching products found</p>
          )}
        </div>
      )}
    </div>
  );
}
