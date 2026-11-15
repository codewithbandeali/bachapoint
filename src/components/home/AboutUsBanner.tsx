'use client';

import Image from 'next/image';

export default function AboutUsBanner() {
  return (
    <section className="w-full bg-white pb-2 md:pb-4">
      <div className="extrokids-container">
        <div className="relative w-full overflow-hidden rounded-[20px]">
          <Image
            src="/assets/images/banners/Lets-get-to-know-each-other_1370x.webp"
            alt="Let's get to know each other"
            width={1370}
            height={300}
            className="block h-auto w-full object-cover"
            sizes="(min-width: 1440px) 1376px, 100vw"
            priority={false}
          />
        </div>
      </div>
    </section>
  );
}
