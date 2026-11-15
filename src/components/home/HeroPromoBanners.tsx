'use client';

import Image from 'next/image';
import Link from 'next/link';

export interface HeroPromoBannerItem {
  id: string;
  title: string;
  image: string;
  href: string;
}

const HERO_PROMO_BANNERS: HeroPromoBannerItem[] = [
  {
    id: 'new-arrivals',
    title: 'New Arrivals',
    image: '/assets/images/categories/shop-by-category/new_arrivals_570x.png',
    href: '/collections/new-arrivals',
  },
  {
    id: 'family-games',
    title: 'Family Game',
    image: '/assets/images/banners/FAMILY_GAMES_WEBSITE_ps_570x.png',
    href: '/collections/family-games',
  },
  {
    id: 'reels-shorts',
    title: 'Items shown on Reels/Shorts',
    image: '/assets/images/categories/shop-by-category/2dfgdf_570x.png',
    href: '/collections/reels-shorts',
  },
];

export default function HeroPromoBanners() {
  return (
    <section aria-label="Featured collections" className="w-full bg-white pt-6 pb-2 md:pt-10">
      <div className="extrokids-container max-w-[1120px]">
        {/* Promo tiles: 3-up on desktop, horizontal scroll-snap on phones. Full artwork is shown (text is baked into the images). */}
        <div className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0">
          {HERO_PROMO_BANNERS.map(banner => (
            <Link
              key={banner.id}
              href={banner.href}
              aria-label={banner.title}
              className="group relative block w-[72%] shrink-0 snap-start overflow-hidden rounded-[20px] shadow-[0_2px_6px_rgba(20,30,50,.06)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(20,30,50,.10)] sm:w-auto"
            >
              <div className="relative aspect-[570/691] w-full">
                <Image
                  src={banner.image}
                  alt={banner.title}
                  fill
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  sizes="(min-width: 1120px) 360px, (min-width: 640px) 33vw, 72vw"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
