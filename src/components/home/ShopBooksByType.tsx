'use client';

import Image from 'next/image';
import Link from 'next/link';
import SectionHeading from '@/components/common/SectionHeading';

export interface BookTypeCategoryItem {
  id: string;
  title: string;
  image: string;
}

const BOOK_TYPE_CATEGORIES: BookTypeCategoryItem[] = [
  {
    id: 'board-books',
    title: 'Board Books',
    image: '/assets/images/categories/books-by-type/board_books.webp',
  },
  {
    id: 'hard-cover',
    title: 'Hard Cover',
    image: '/assets/images/categories/books-by-type/hard_cover.webp',
  },
  {
    id: 'paper-back-books',
    title: 'Paper Back Books',
    image: '/assets/images/categories/books-by-type/paper_back_books.webp',
  },
  {
    id: 'special-books',
    title: 'Special Books',
    image: '/assets/images/categories/books-by-type/special_books.webp',
  },
];

export default function ShopBooksByType() {
  return (
    <section id="shop-books-by-type" className="w-full section-y bg-[#FAFBFC] pt-0 md:pt-0">
      <div className="extrokids-container">
        <SectionHeading title="Shop books by type" accent="purple" />

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {BOOK_TYPE_CATEGORIES.map(item => (
            <Link
              key={item.id}
              href={`/collections/${item.id}`}
              aria-label={item.title}
              className="group relative block overflow-hidden rounded-[16px] bg-white shadow-[0_2px_6px_rgba(20,30,50,.06)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(20,30,50,.10)]"
            >
              <div className="relative w-full aspect-[10/7] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(min-width: 1024px) 300px, (min-width: 768px) 240px, 180px"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
