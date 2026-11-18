import { inStockFirst, maxDiscount } from '@/lib/product-utils';
import { FLAT_50_OFFER_PRODUCTS } from '@/data/products';
import { withLive } from '@/lib/woocommerce';
import ProductCarousel from './ProductCarousel';
import ProductCarouselItems from './ProductCarouselItems';

const BASE = FLAT_50_OFFER_PRODUCTS;

export default async function FlatFiftyOfferProducts() {
  // Live WooCommerce price/stock layered on the built-in catalogue; in-stock products lead.
  const items = inStockFirst(await withLive(BASE));
  const topDiscount = maxDiscount(items);
  const heading = topDiscount > 0 ? `Up to ${topDiscount}% off` : 'Special offers';
  return (
    <ProductCarousel
      sectionId="flat-fifty-offer"
      title={heading}
      href="/collections/flat-50-offer"
      accent="pink"
    >
      <ProductCarouselItems products={items} />
    </ProductCarousel>
  );
}
