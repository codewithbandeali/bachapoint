'use client';

import Image from 'next/image';
import Link from 'next/link';
import SectionHeading from '@/components/common/SectionHeading';

export interface BookAgeCategoryItem {
  id: string;
  title: string;
  image: string;
}

const BOOK_AGE_CATEGORIES: BookAgeCategoryItem[] = [
  {
    id: 'books-0-2-years',
    title: 'Books for 0-2 Years',
    image: '/assets/images/categories/books-by-age/books_0_2_years_1year.webp',
  },
  {
    id: 'books-2-4-years',
    title: 'Books for 2-4 Years',
    image: '/assets/images/categories/books-by-age/books_2_4_years_2year.webp',
  },
  {
    id: 'books-4-7-years',
    title: 'Books for 4-7 Years',
    image: '/assets/images/categories/books-by-age/books_4_7_years_3year.webp',
  },
  {
    id: 'books-7-10-years',
    title: 'Books for 7-10 Years',
    image: '/assets/images/categories/books-by-age/books_7_10_years_4year.webp',
  },
  {
    id: 'books-10-plus-years',
    title: 'Books for 10+ Years',
    image: '/assets/images/categories/books-by-age/books_10_plus_years_5year.webp',
  },
];

export default function ShopBooksByAge() {
  return (
    <section id="shop-books-by-age" className="w-full section-y bg-white">
      <div className="extrokids-container">
        <SectionHeading title="Shop books by age" subtitle="Stories and activity books for every reader" accent="purple" />

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 md:gap-4">
          {BOOK_AGE_CATEGORIES.map(item => (
            <Link
              key={item.id}
              href={`/collections/${item.id}`}
              aria-label={item.title}
              className="group relative block rounded-[16px] bg-[#F7F0FF] p-3 shadow-[0_2px_6px_rgba(20,30,50,.06)] transition-all duration-200 ease-out hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(20,30,50,.10)] sm:p-4"
            >
              <div className="relative w-full aspect-square overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-contain transition-transform duration-500 group-hover:scale-105"
                  sizes="(min-width: 1024px) 200px, (min-width: 768px) 160px, 120px"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
