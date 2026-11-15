'use client';

import Image from 'next/image';
import Link from 'next/link';

export interface FeaturedBannerItem {
  id: string;
  title: string;
  image: string;
}

const FEATURED_BANNERS: FeaturedBannerItem[] = [
  {
    id: 'return-gift',
    title: 'Return Gift',
    image: '/assets/images/banners/return_gift_banner_1_670x.webp',
  },
  {
    id: 'womens-imported-napkins',
    title: "Women's Imported Napkins",
    image: '/assets/images/banners/womens_napkins_670x.webp',
  },
  {
    id: 'warehouse-clearance',
    title: 'Warehouse Clearance',
    image: '/assets/images/banners/warehouse_clearance_category_banner_1_670x.webp',
  },
];

export default function FeaturedCategoryBanners() {
  return (
    <section id="featured-category-banners" className="w-full bg-white mb-[20px]">
      <div className="max-w-[1370px] mx-auto px-4 xl:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[15px]">
          {FEATURED_BANNERS.map(banner => (
            <Link
              key={banner.id}
              href={`/collections/${banner.id}`}
              className="w-full relative cursor-pointer block group overflow-hidden rounded hover:scale-[1.02] transition-transform"
            >
              <div className="relative w-full aspect-[670/560] overflow-hidden">
                <Image
                  src={banner.image}
                  alt={banner.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(min-width: 768px) 440px, 100vw"
                  priority={false}
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
