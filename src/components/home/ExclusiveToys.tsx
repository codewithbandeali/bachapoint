import { inStockFirst } from '@/lib/product-utils';
import { EXCLUSIVE_TOYS_PRODUCTS } from '@/data/products';
import ProductCarousel from './ProductCarousel';

const ITEMS = inStockFirst(EXCLUSIVE_TOYS_PRODUCTS);

export default function ExclusiveToys() {
  return (
    <ProductCarousel
      title="Exclusive toys"
      href="/collections/exclusive-toys"
      accent="purple"
      products={ITEMS}
    />
  );
}
