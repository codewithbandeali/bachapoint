import { inStockFirst } from '@/lib/product-utils';
import { TOP_SELLING_PRODUCTS } from '@/data/products';
import ProductCarousel from './ProductCarousel';
import ProductCarouselItems from './ProductCarouselItems';

// In-stock products lead each section; out-of-stock ones are kept but pushed to the end.
const ITEMS = inStockFirst(TOP_SELLING_PRODUCTS);

export default function TopSellingProducts() {
  return (
    <ProductCarousel
      sectionId="top-selling-toys"
      title="Top selling toys"
      href="/collections/top-selling-toys"
      accent="yellow"
    >
      <ProductCarouselItems products={ITEMS} />
    </ProductCarousel>
  );
}
