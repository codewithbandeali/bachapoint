'use client';

import Image from 'next/image';
import Link from 'next/link';
import SectionHeading from '@/components/common/SectionHeading';

export interface CategoryBannerItem {
  id: string;
  title: string;
  image: string;
}

const CATEGORY_BANNERS: CategoryBannerItem[] = [
  {
    id: 'all-toys',
    title: 'All Toys',
    image: '/assets/images/categories/shop-by-category/ALL_TOYS_1_570x.png',
  },
  {
    id: 'educational-toys',
    title: 'Educational Toys',
    image: '/assets/images/categories/shop-by-category/EDUCATIONAL_TOYS_2_570x.png',
  },
  {
    id: 'puzzles',
    title: 'Puzzles',
    image: '/assets/images/categories/shop-by-category/PUZZLES_570x.png',
  },
  {
    id: 'constructional-toys',
    title: 'Constructional Toys',
    image: '/assets/images/categories/shop-by-category/CONSTRUCTIONAL_TOYS_3_570x.png',
  },
  {
    id: 'fun-play-toys',
    title: 'Fun Play Toys',
    image: '/assets/images/categories/shop-by-category/FUNPLAY_TOYS_570x.png',
  },
  {
    id: 'pretend-play',
    title: 'Pretend Play',
    image: '/assets/images/categories/shop-by-category/PRETEND_PLAY_570x.png',
  },
  {
    id: 'open-ended-toys',
    title: 'Open Ended Toys',
    image: '/assets/images/categories/shop-by-category/OPEN_ENDED_TOYS_570x.png',
  },
  {
    id: 'rainbow-stackers',
    title: 'Rainbow Stackers',
    image: '/assets/images/categories/shop-by-category/RAINBOW_STAKERS_570x.png',
  },
  {
    id: 'magnatiles',
    title: 'Magnatiles',
    image: '/assets/images/categories/shop-by-category/MAGNATILES_570x.png',
  },
  {
    id: 'kinetic-sand',
    title: 'Kinetic Sand',
    image: '/assets/images/categories/shop-by-category/KINETIC_SAND_570x.png',
  },
  {
    id: 'family-games',
    title: 'Family Games',
    image: '/assets/images/categories/shop-by-category/FAMILY_GAMES_3_570x.png',
  },
  {
    id: 'clay-and-slime',
    title: 'Clay and Slime',
    image: '/assets/images/categories/shop-by-category/SLIME_1_570x.png',
  },
  {
    id: 'new-arrivals',
    title: 'New Arrivals',
    image: '/assets/images/categories/shop-by-category/new_arrivals_570x.png',
  },
  {
    id: 'school-supplies',
    title: 'School Supplies',
    image: '/assets/images/categories/shop-by-category/school_supplies_website_570x.png',
  },
  {
    id: 'kids-accessories',
    title: 'Kids Accessories',
    image: '/assets/images/categories/shop-by-category/accessories_final_570x.png',
  },
  {
    id: 'return-gift',
    title: 'Return Gift',
    image: '/assets/images/categories/shop-by-category/return_gift_website_570x.png',
  },
];

export default function ShopByCategory() {
  return (
    <section id="shop-by-category" className="w-full section-y bg-white">
      <div className="extrokids-container">
        <SectionHeading
          title="Shop by category"
          subtitle="Browse our full range of toys, games and learning kits"
          accent="pink"
        />

        {/* 2 columns on mobile, 4 on desktop; every tile fully clickable */}
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {CATEGORY_BANNERS.map(item => (
            <Link
              key={item.id}
              href={`/collections/${item.id}`}
             
              aria-label={item.title}
              className="group relative block rounded-[16px] transition-transform duration-200 ease-out hover:-translate-y-1"
            >
              {/* Artwork already carries its own rounded tile, so shadow follows the alpha edge */}
              <div className="relative w-full">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={570}
                  height={470}
                  className="h-auto w-full object-contain drop-shadow-[0_2px_6px_rgba(20,30,50,.12)] transition-[filter] duration-200 ease-out group-hover:drop-shadow-[0_8px_16px_rgba(20,30,50,.18)]"
                  sizes="(min-width: 1024px) 320px, (min-width: 768px) 250px, 180px"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
