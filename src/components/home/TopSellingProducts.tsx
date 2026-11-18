import { inStockFirst } from '@/lib/product-utils';
import { TOP_SELLING_PRODUCTS } from '@/data/products';
import { withLive } from '@/lib/woocommerce';
import ProductCarousel from './ProductCarousel';
import ProductCarouselItems from './ProductCarouselItems';

const BASE = TOP_SELLING_PRODUCTS;

export default async function TopSellingProducts() {
  // Live WooCommerce price/stock layered on the built-in catalogue; in-stock products lead.
  const items = inStockFirst(await withLive(BASE));
  return (
    <ProductCarousel
      sectionId="top-selling-toys"
      title="Top selling toys"
      href="/collections/top-selling-toys"
      accent="yellow"
    >
      <ProductCarouselItems products={items} />
    </ProductCarousel>
  );
}
