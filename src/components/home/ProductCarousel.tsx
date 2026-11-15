'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import SectionHeading from '@/components/common/SectionHeading';
import ProductCard from './ProductCard';
import type { Product } from '@/types';

interface ProductCarouselProps {
  title: string;
  href: string;
  accent?: 'yellow' | 'pink' | 'blue' | 'purple';
  products: Product[];
  sectionId?: string;
}

/**
 * Shared homepage product carousel.
 *
 * Native CSS scroll-snap does the sliding, so swiping on phones is handled by the
 * browser (smooth, GPU-driven, no JS touch handlers) and column counts follow
 * Design.md section 8: 2 (mobile) / 3 (>=640) / 4 (>=1024) / 5 (>=1280).
 * Card widths are derived from the column count and gap, so nothing overflows at any width.
 */
export default function ProductCarousel({ title, href, accent = 'yellow', products, sectionId }: ProductCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    update();
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    const ro = new ResizeObserver(onScroll);
    ro.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener('scroll', onScroll);
      ro.disconnect();
    };
  }, [update, products.length]);

  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: 'smooth' });
  };

  return (
    <section id={sectionId} className="w-full section-y bg-[#FAFBFC]">
      <div className="extrokids-container">
        <SectionHeading title={title} href={href} align="left" accent={accent} />

        <div className="relative">
          {canPrev && (
            <button
              type="button"
              onClick={() => scrollByPage(-1)}
              aria-label={`Previous ${title}`}
              className="carousel-arrow absolute left-1 top-1/2 z-20 hidden -translate-y-1/2 md:flex xl:-left-5"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
              </svg>
            </button>
          )}
          {canNext && (
            <button
              type="button"
              onClick={() => scrollByPage(1)}
              aria-label={`Next ${title}`}
              className="carousel-arrow absolute right-1 top-1/2 z-20 hidden -translate-y-1/2 md:flex xl:-right-5"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
              </svg>
            </button>
          )}

          {/* py-3/-my-3 keeps the card hover-lift and shadow from being clipped by overflow-x */}
          <div
            ref={trackRef}
            role="region"
            aria-roledescription="carousel"
            aria-label={title}
            className="-my-3 flex snap-x snap-mandatory gap-[var(--gap)] overflow-x-auto overscroll-x-contain scroll-smooth py-3 [--cols:2] [--gap:12px] [scrollbar-width:none] sm:[--cols:3] sm:[--gap:16px] md:[--gap:20px] lg:[--cols:4] xl:[--cols:5] [&::-webkit-scrollbar]:hidden"
          >
            {products.map(product => (
              <div
                key={product.id}
                className="flex shrink-0 basis-[calc((100%-(var(--cols)-1)*var(--gap))/var(--cols))] snap-start flex-col"
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
