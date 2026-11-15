import type { Product } from '@/types';
import ProductCard from './ProductCard';

/**
 * Server component: renders the cards for a <ProductCarousel>. Width comes from the
 * --cols / --gap variables the carousel sets per breakpoint, so no card is a fixed width.
 */
export default function ProductCarouselItems({ products }: { products: Product[] }) {
  return (
    <>
      {products.map(product => (
        <div
          key={product.id}
          className="flex shrink-0 basis-[calc((100%-(var(--cols)-1)*var(--gap))/var(--cols))] snap-start flex-col"
        >
          <ProductCard product={product} hoverSwap={false} />
        </div>
      ))}
    </>
  );
}
