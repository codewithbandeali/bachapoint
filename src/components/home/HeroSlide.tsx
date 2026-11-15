import Link from 'next/link';
import { getImageProps } from 'next/image';

interface HeroSlideProps {
  desktopImage: string;
  mobileImage: string;
  title: string;
  href?: string;
  priority?: boolean;
}

export default function HeroSlide({
  desktopImage,
  mobileImage,
  title,
  href = '/collections/all',
  priority = false,
}: HeroSlideProps) {
  // Art direction through next/image: each breakpoint gets its own artwork, and the
  // optimizer serves a right-sized AVIF/WebP for the device instead of the raw file.
  const common = { alt: title, fill: true, priority, quality: 75 } as const;

  const desktopSizes = '(min-width: 1440px) 1376px, (min-width: 768px) 96vw, 100vw';
  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({ ...common, src: desktopImage, sizes: desktopSizes });

  const {
    props: { srcSet: _mobileSrcSet, ...imgProps },
  } = getImageProps({ ...common, src: mobileImage, sizes: '100vw' });

  return (
    <>
      {/* getImageProps does not emit a preload link. React hoists these into <head>; each is
          media-gated so a phone never downloads the desktop artwork. This is the LCP image. */}
      {priority && (
        <>
          <link rel="preload" as="image" imageSrcSet={desktopSrcSet} imageSizes={desktopSizes} media="(min-width: 768px)" fetchPriority="high" />
          <link rel="preload" as="image" imageSrcSet={_mobileSrcSet} imageSizes="100vw" media="(max-width: 767px)" fetchPriority="high" />
        </>
      )}
    {/* The artwork has its CTA baked in, so the whole banner is the link. */}
    <Link
      href={href}
      aria-label={`${title} - shop now`}
      className="group relative block w-full overflow-hidden rounded-[16px] md:rounded-[20px]"
    >
      <div className="relative aspect-[1080/1200] min-h-[350px] w-full md:aspect-[1920/800] md:min-h-[300px] md:max-h-[640px]">
        <picture>
          <source media="(min-width: 768px)" srcSet={desktopSrcSet} />
          <source srcSet={_mobileSrcSet} />
          {/* getImageProps returns the <img> attributes; next/image itself can't do <picture> art direction */}
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img
            {...imgProps}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.015]"
          />
        </picture>
      </div>
    </Link>
    </>
  );
}
