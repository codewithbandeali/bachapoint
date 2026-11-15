'use client';

import Image from 'next/image';
import Link from 'next/link';
import SectionHeading from '@/components/common/SectionHeading';

export interface CraftCategoryItem {
  id: string;
  title: string;
  image: string;
}

const CRAFT_CATEGORIES: CraftCategoryItem[] = [
  {
    id: 'all-craft-supplies',
    title: 'All Craft Supplies',
    image: '/assets/images/categories/craft/all_craft_supplies.webp',
  },
  {
    id: 'craft-sheets',
    title: 'Craft Sheets',
    image: '/assets/images/categories/craft/craft_sheets.webp',
  },
  {
    id: 'stickers',
    title: 'Stickers',
    image: '/assets/images/categories/craft/stickers.webp',
  },
  {
    id: 'punches',
    title: 'Punches',
    image: '/assets/images/categories/craft/punches.webp',
  },
  {
    id: 'clay',
    title: 'Clay',
    image: '/assets/images/categories/craft/clay.webp',
  },
  {
    id: 'stationery',
    title: 'Stationery',
    image: '/assets/images/categories/craft/stationery.webp',
  },
  {
    id: 'tapes',
    title: 'Tapes',
    image: '/assets/images/categories/craft/tapes.webp',
  },
  {
    id: 'painting-needs',
    title: 'Painting Needs',
    image: '/assets/images/categories/craft/painting_needs.webp',
  },
];

export default function ShopCraftSupplies() {
  return (
    <section id="shop-craft-supplies" className="relative w-full section-y bg-[#FFF0F6]">
      <div className="extrokids-container">
        {/* Soft pink section with white cards: pink accent instead of a saturated block (Design.md §17) */}
        <SectionHeading
          title="Shop craft supplies"
          subtitle="Get creative with colours, clay, stickers and more"
          accent="pink"
        />

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {CRAFT_CATEGORIES.map(item => (
            <Link
              key={item.id}
              href={`/collections/${item.id}`}
              aria-label={item.title}
              className="group relative block overflow-hidden rounded-[16px] border border-white bg-white shadow-[0_2px_6px_rgba(20,30,50,.06)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(20,30,50,.10)]"
            >
              <div className="relative aspect-square w-full overflow-hidden">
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
