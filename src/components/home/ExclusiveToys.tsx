import { inStockFirst } from '@/lib/product-utils';
import { EXCLUSIVE_TOYS_PRODUCTS } from '@/data/products';
import { withLive } from '@/lib/woocommerce';
import ProductCarousel from './ProductCarousel';
import ProductCarouselItems from './ProductCarouselItems';

const BASE = EXCLUSIVE_TOYS_PRODUCTS;

export default async function ExclusiveToys() {
  // Live WooCommerce price/stock layered on the built-in catalogue; in-stock products lead.
  const items = inStockFirst(await withLive(BASE));
  return (
    <ProductCarousel
      title="Exclusive toys"
      href="/collections/exclusive-toys"
      accent="purple"
    >
      <ProductCarouselItems products={items} />
    </ProductCarousel>
  );
}
