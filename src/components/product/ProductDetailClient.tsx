'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Heart, Minus, Plus, ShoppingCart, ShieldCheck, Truck, Lock, PackageCheck, ChevronRight, Check } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ProductCard from '@/components/home/ProductCard';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import GiftReadyWidget, { GiftOptions } from '@/components/product/GiftReadyWidget';
import { isFlashSaleActive } from '@/lib/product-utils';
import SectionHeading from '@/components/common/SectionHeading';
import ProductDescriptionTab from '@/components/product/ProductDescriptionTab';
import ProductSpecificationsTab from '@/components/product/ProductSpecificationsTab';

interface ProductDetailClientProps {
  product: Product;
  /** Pre-selected on the server so the whole catalogue is not shipped to the browser. */
  relatedProducts: Product[];
}

export default function ProductDetailClient({ product, relatedProducts }: ProductDetailClientProps) {
  const router = useRouter();
  const { addToCart, closeCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(product?.image?.src || '');
  const [activeTab, setActiveTab] = useState<'description' | 'specs'>('description');
  const [giftOptions, setGiftOptions] = useState<GiftOptions>({
    giftWrap: false,
    giftCard: false,
    giftCardNote: '',
  });

  // Keep state in sync when dynamic route parameter / product changes
  useEffect(() => {
    if (product?.image?.src) {
      setSelectedImage(product.image.src);
    }
    setQuantity(1);
    setGiftOptions({
      giftWrap: false,
      giftCard: false,
      giftCardNote: '',
    });
  }, [product?.id, product?.slug, product?.image?.src]);

  const isOutOfStock = product?.stockStatus === 'outofstock';
  const inWishlist = product ? isInWishlist(product.id) : false;

  const images = [
    product?.image?.src,
    ...(product?.hoverImage?.src ? [product.hoverImage.src] : []),
  ].filter(Boolean) as string[];

  const currentDisplayImage = selectedImage || product?.image?.src || '/assets/images/f1.png';

  const formattedPrice = product?.price ? `Rs. ${product.price.toLocaleString('en-PK')}.00` : 'Rs. 0.00';
  const formattedComparePrice = product?.compareAtPrice
    ? `Rs. ${product.compareAtPrice.toLocaleString('en-PK')}.00`
    : null;

  const discountPercent =
    product?.compareAtPrice && product?.price
      ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
      : 0;

  const TABS: { id: 'description' | 'specs'; label: string }[] = [
    { id: 'description', label: 'Description' },
    { id: 'specs', label: 'Specifications' },
  ];

  const PERKS = [
    { Icon: ShieldCheck, text: '100% genuine quality products' },
    { Icon: Truck, text: 'Free shipping over Rs. 4999' },
    { Icon: Lock, text: 'Safe & secure checkout' },
    { Icon: PackageCheck, text: 'Dispatched in 24 hours' },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />

      <main className="flex-1 pb-12 pt-4 md:pt-6">
        {/* Breadcrumb */}
        <div className="extrokids-container mb-4 md:mb-5">
          <nav className="flex flex-wrap items-center gap-1.5 text-[14px] text-[#515B6B]" aria-label="Breadcrumb">
            <Link href="/" className="rounded px-1 py-1.5 hover:text-[#B98200] hover:underline">Home</Link>
            <ChevronRight className="h-4 w-4 text-[#A8B0BC]" aria-hidden="true" />
            <Link href="/collections/toys" className="rounded px-1 py-1.5 hover:text-[#B98200] hover:underline">Toys</Link>
            <ChevronRight className="h-4 w-4 text-[#A8B0BC]" aria-hidden="true" />
            <span aria-current="page" className="max-w-[320px] truncate font-semibold text-[#172033]">{product?.name || 'Product'}</span>
          </nav>
        </div>

        <div className="extrokids-container">
          {/* Product details */}
          <div className="grid grid-cols-1 gap-6 rounded-[16px] border border-[#EAEDEF] bg-white p-3 shadow-[0_2px_6px_rgba(20,30,50,.06)] sm:p-6 lg:grid-cols-2 lg:gap-10 lg:p-8">
            {/* Gallery */}
            <div className="flex w-full flex-col gap-3 lg:sticky lg:top-24 lg:self-start">
              <div className="group relative mx-auto aspect-square w-full max-w-[560px] overflow-hidden rounded-[12px] border border-[#EAEDEF] bg-[#FAFBFC]">
                <Image
                  src={currentDisplayImage}
                  alt={product?.name || 'Product'}
                  fill
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="object-contain p-3 transition-transform duration-200 group-hover:scale-[1.03] sm:p-5"
                  priority
                />
                {isOutOfStock ? (
                  <span className="absolute left-3 top-3 z-10 rounded-full bg-[#687386] px-3 py-1 text-[12px] font-extrabold text-white">Out of stock</span>
                ) : discountPercent > 0 ? (
                  <span className="absolute left-3 top-3 z-10 rounded-full bg-[#E94343] px-3 py-1 text-[12px] font-extrabold text-white">
                    {product && isFlashSaleActive(product) ? 'Flash sale · ' : ''}{discountPercent}% off
                  </span>
                ) : null}
              </div>

              {images.length > 1 && (
                <div className="mx-auto flex w-full max-w-[560px] items-center gap-2 overflow-x-auto pb-1 sm:gap-3" role="list" aria-label="Product images">
                  {images.map((imgSrc, idx) => (
                    <button
                      key={idx}
                      type="button"
                      role="listitem"
                      onClick={() => setSelectedImage(imgSrc)}
                      aria-label={`Show image ${idx + 1}`}
                      aria-current={currentDisplayImage === imgSrc}
                      className={`relative h-[68px] w-[68px] shrink-0 overflow-hidden rounded-[8px] border-2 bg-[#FAFBFC] transition-all duration-150 sm:h-20 sm:w-20 ${
                        currentDisplayImage === imgSrc
                          ? 'border-[#F6B900] shadow-[0_2px_6px_rgba(20,30,50,.10)]'
                          : 'border-[#EAEDEF] opacity-80 hover:opacity-100'
                      }`}
                    >
                      <Image src={imgSrc} alt="" fill sizes="80px" className="object-contain p-1" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Info & actions */}
            <div className="flex min-w-0 flex-col gap-4">
              {/* Title + wishlist */}
              <div className="flex items-start justify-between gap-3">
                <h1 className="flex-1 font-poppins text-[24px] font-bold leading-[1.25] text-[#172033] md:text-[30px]">
                  {product?.name || 'Product details'}
                </h1>
                <button
                  type="button"
                  onClick={() => toggleWishlist(product)}
                  aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
                  aria-pressed={inWishlist}
                  className={`flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-all duration-150 ${
                    inWishlist
                      ? 'border-[#F52D91] bg-[#F52D91] text-white'
                      : 'border-[#DCE1E8] bg-white text-[#172033] hover:border-[#F52D91] hover:text-[#F52D91]'
                  }`}
                >
                  <Heart className={`h-5 w-5 ${inWishlist ? 'fill-current' : ''}`} strokeWidth={2} aria-hidden="true" />
                </button>
              </div>


              {/* Price */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-[12px] bg-[#FAFBFC] p-4">
                <span className="text-[28px] font-extrabold leading-none text-[#172033] md:text-[32px]">{formattedPrice}</span>
                {formattedComparePrice && (
                  <span className="text-[16px] text-[#687386] line-through">{formattedComparePrice}</span>
                )}
                {discountPercent > 0 && (
                  <span className="rounded-full bg-[#E94343] px-3 py-1 text-[13px] font-extrabold text-white">{discountPercent}% off</span>
                )}
              </div>

              {/* Availability */}
              <div className="flex items-center gap-2 text-[14px]">
                <span className="font-semibold text-[#515B6B]">Availability:</span>
                {isOutOfStock ? (
                  <span className="rounded-full bg-[#EAEDEF] px-3 py-1 font-extrabold text-[#515B6B]">Out of stock</span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#E4F8EE] px-3 py-1 font-extrabold text-[#168A52]">
                    <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" /> In stock &amp; ready to ship
                  </span>
                )}
              </div>

              {/* Quantity + primary actions come first: price and purchase actions are never buried */}
              {!isOutOfStock && (
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <span id="qty-label" className="text-[14px] font-extrabold text-[#172033]">Quantity</span>
                    <div role="group" aria-labelledby="qty-label" className="flex items-center overflow-hidden rounded-full border border-[#DCE1E8] bg-white">
                      <button
                        type="button"
                        onClick={() => setQuantity(q => Math.max(1, q - 1))}
                        aria-label="Decrease quantity"
                        className="flex h-11 w-11 cursor-pointer items-center justify-center text-[#172033] transition-colors hover:bg-[#F5F7FA]"
                      >
                        <Minus className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                      </button>
                      <span aria-live="polite" className="flex h-11 min-w-[44px] items-center justify-center px-2 text-[16px] font-extrabold text-[#172033]">{quantity}</span>
                      <button
                        type="button"
                        onClick={() => setQuantity(q => q + 1)}
                        aria-label="Increase quantity"
                        className="flex h-11 w-11 cursor-pointer items-center justify-center text-[#172033] transition-colors hover:bg-[#F5F7FA]"
                      >
                        <Plus className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => addToCart(product, quantity, giftOptions)}
                      className="inline-flex min-h-[52px] w-full cursor-pointer sm:w-auto sm:flex-1 items-center justify-center gap-2 rounded-full border-2 border-[#00a9df] bg-white text-[15px] font-extrabold text-[#00a9df] transition-all duration-200 hover:bg-[#00a9df]/20 hover:border-[#008ec0] hover:text-[#008ec0] hover:shadow-sm"
                    >
                      <ShoppingCart className="h-5 w-5" strokeWidth={2.25} aria-hidden="true" />
                      Add to cart
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        addToCart(product, quantity, giftOptions);
                        closeCart();
                        router.push('/checkout');
                      }}
                      className="inline-flex min-h-[52px] w-full cursor-pointer sm:w-auto sm:flex-1 items-center justify-center rounded-full border border-[#00a9df] bg-[#00a9df] text-[15px] font-extrabold text-white transition-all duration-200 hover:bg-black hover:border-black hover:shadow-sm"
                    >
                      Buy Now
                    </button>
                  </div>

                  {/* Extras */}
                  <GiftReadyWidget giftOptions={giftOptions} onChange={setGiftOptions} />

                  <div className="rounded-[12px] border border-[#CFE9F7] bg-[#EFF8FF] p-4">
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#087BC0] px-2.5 py-0.5 text-[12px] font-extrabold text-white">5% off</span>
                      <span className="text-[15px] font-extrabold text-[#172033]">Pay via bank transfer</span>
                    </div>
                    {product?.price && (
                      <div className="mb-3 flex flex-wrap items-baseline gap-2">
                        <span className="text-[20px] font-extrabold text-[#087BC0]">
                          Rs. {Math.round(product.price * 0.95).toLocaleString('en-PK')}.00
                        </span>
                        <span className="text-[14px] text-[#687386] line-through">
                          Rs. {product.price.toLocaleString('en-PK')}.00
                        </span>
                        <span className="text-[13px] font-bold text-[#168A52]">
                          Save Rs. {Math.round(product.price * 0.05).toLocaleString('en-PK')}
                        </span>
                      </div>
                    )}
                    <p className="text-[14px] text-[#515B6B]">Choose <strong>bank deposit</strong> at checkout. We will contact you with our account details to complete your payment.</p>
                  </div>
                </div>
              )}

              {/* Perks */}
              <ul className="grid grid-cols-1 gap-2.5 border-t border-[#EAEDEF] pt-4 text-[14px] text-[#515B6B] sm:grid-cols-2">
                {PERKS.map(({ Icon, text }) => (
                  <li key={text} className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FFF3C4] text-[#B98200]">
                      <Icon className="h-4 w-4" strokeWidth={2.25} aria-hidden="true" />
                    </span>
                    {text}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Tabs */}
          <div id="product-tabs-section" className="mt-8 scroll-mt-24 overflow-hidden rounded-[16px] border border-[#EAEDEF] bg-white shadow-[0_2px_6px_rgba(20,30,50,.06)] sm:mt-10">
            <div role="tablist" aria-label="Product information" className="flex overflow-x-auto border-b border-[#EAEDEF] bg-[#FAFBFC] px-2 pt-2">
              {TABS.map(t => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === t.id}
                  onClick={() => setActiveTab(t.id)}
                  className={`h-11 shrink-0 cursor-pointer rounded-t-[8px] px-4 text-[14px] font-extrabold transition-colors duration-150 sm:px-6 ${
                    activeTab === t.id
                      ? 'bg-[#F6B900] text-[#172033]'
                      : 'text-[#515B6B] hover:bg-[#F5F7FA] hover:text-[#172033]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div role="tabpanel" className="p-5 text-[15px] leading-relaxed text-[#242A35] md:p-8">
              {activeTab === 'description' && <ProductDescriptionTab product={product} />}
              {activeTab === 'specs' && <ProductSpecificationsTab product={product} />}
            </div>
          </div>

          {/* Related */}
          <div className="mt-12 rounded-[16px] bg-[#FAFBFC] p-5 md:p-8">
            <SectionHeading title="You may also like" accent="yellow" />
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
              {relatedProducts.map(relProduct => (
                <ProductCard key={relProduct.id} product={relProduct} />
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
