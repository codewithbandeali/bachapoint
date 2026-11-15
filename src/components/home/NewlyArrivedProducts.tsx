import { inStockFirst } from '@/lib/product-utils';
import { NEWLY_ARRIVED_PRODUCTS } from '@/data/products';
import ProductCarousel from './ProductCarousel';
import ProductCarouselItems from './ProductCarouselItems';

const ITEMS = inStockFirst(NEWLY_ARRIVED_PRODUCTS);

export default function NewlyArrivedProducts() {
  return (
    <ProductCarousel
      sectionId="newly-arrived"
      title="Newly arrived"
      href="/collections/newly-arrived"
      accent="blue"
    >
      <ProductCarouselItems products={ITEMS} />
    </ProductCarousel>
  );
}
