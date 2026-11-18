import { inStockFirst } from '@/lib/product-utils';
import { NEWLY_ARRIVED_PRODUCTS } from '@/data/products';
import { withLive } from '@/lib/woocommerce';
import ProductCarousel from './ProductCarousel';
import ProductCarouselItems from './ProductCarouselItems';

const BASE = NEWLY_ARRIVED_PRODUCTS;

export default async function NewlyArrivedProducts() {
  // Live WooCommerce price/stock layered on the built-in catalogue; in-stock products lead.
  const items = inStockFirst(await withLive(BASE));
  return (
    <ProductCarousel
      sectionId="newly-arrived"
      title="Newly arrived"
      href="/collections/newly-arrived"
      accent="blue"
    >
      <ProductCarouselItems products={items} />
    </ProductCarousel>
  );
}
