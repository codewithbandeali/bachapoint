import { inStockFirst, maxDiscount } from '@/lib/product-utils';
import { FLAT_50_OFFER_PRODUCTS } from '@/data/products';
import ProductCarousel from './ProductCarousel';
import ProductCarouselItems from './ProductCarouselItems';

const ITEMS = inStockFirst(FLAT_50_OFFER_PRODUCTS);
const TOP_DISCOUNT = maxDiscount(ITEMS);
const HEADING = TOP_DISCOUNT > 0 ? `Up to ${TOP_DISCOUNT}% off` : 'Special offers';

export default function FlatFiftyOfferProducts() {
  return (
    <ProductCarousel
      sectionId="flat-fifty-offer"
      title={HEADING}
      href="/collections/flat-50-offer"
      accent="pink"
    >
      <ProductCarouselItems products={ITEMS} />
    </ProductCarousel>
  );
}
