import HeroSlide from './HeroSlide';

export interface SlideData {
  id: string;
  desktopImage: string;
  mobileImage: string;
  title: string;
  href: string;
}

const HERO_SLIDES: SlideData[] = [
  {
    id: 'slide-1',
    desktopImage: '/assets/images/banners/banner_desktop.png',
    mobileImage: '/assets/images/banners/banner_mobile2.png',
    title: 'Unbox joy for kids: get 10% off on prepaid orders',
    href: '/collections/top-selling-toys',
  },
];

export default function HeroSlider() {
  const slide = HERO_SLIDES[0];

  return (
    <section aria-label="Featured offer" className="relative w-full bg-white pt-3 md:pt-5">
      <div className="extrokids-container">
        <HeroSlide
          desktopImage={slide.desktopImage}
          mobileImage={slide.mobileImage}
          title={slide.title}
          href={slide.href}
          priority
        />
      </div>
    </section>
  );
}
