'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';

export default function CartDrawer() {
  const router = useRouter();
  const { cartItems, isCartOpen, closeCart, removeFromCart, updateQuantity, subtotal, totalQuantity } = useCart();

  if (!isCartOpen) return null;

  const freeShippingThreshold = 4999;
  const amountNeeded = Math.max(0, freeShippingThreshold - subtotal);
  const progressPercent = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        onClick={closeCart}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        aria-hidden="true"
      />

      {/* Slide-out Drawer */}
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col z-10 font-poppins">
        {/* Header */}
        <div className="p-4 border-b border-[#e6e6e6] flex items-center justify-between bg-[#fafafa]">
          <div className="flex items-center space-x-2">
            <h3 className="text-base font-bold uppercase text-[#232323]">SHOPPING CART</h3>
            <span className="bg-[#00a9df] text-white text-xs font-bold px-2 py-0.5 rounded-full">
              {totalQuantity}
            </span>
          </div>
          <button
            onClick={closeCart}
            className="-mr-2 flex h-11 w-11 items-center justify-center text-[#232323] hover:text-[#e95144] transition-colors"
            aria-label="Close Cart"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
            </svg>
          </button>
        </div>

        {/* Free Shipping Progress Bar */}
        <div className="p-4 bg-[#e0f6fc] border-b border-[#b8eaf5]">
          {amountNeeded > 0 ? (
            <p className="text-xs text-[#00a9df] font-medium mb-1.5 text-center">
              Add <span className="font-bold">Rs. {amountNeeded.toLocaleString('en-PK')}.00</span> more to get <span className="font-bold uppercase">Free Shipping!</span>
            </p>
          ) : (
            <p className="text-xs text-[#00a9df] font-bold mb-1.5 text-center flex items-center justify-center gap-1">
              🎉 Congratulations! You qualified for FREE Shipping!
            </p>
          )}
          <div className="w-full bg-[#b8eaf5] h-2 rounded-full overflow-hidden">
            <div
              className="bg-[#00a9df] h-full transition-all duration-500 rounded-full"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Cart Item List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-center space-y-3">
              <svg className="w-16 h-16 text-[#cccccc]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <p className="text-sm text-[#777777] font-medium">Your shopping cart is currently empty.</p>
              <button
                onClick={closeCart}
                className="bg-[#00a9df] text-white text-xs font-bold py-2.5 px-6 rounded uppercase tracking-wider hover:bg-[#008ec0] transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            cartItems.map((item, index) => {
              const itemUnitPrice = item.product.price + (item.giftOptions?.giftPrice || 0);
              return (
                <div
                  key={`${item.product.id}-${index}`}
                  className="flex items-center space-x-3 p-3 bg-[#fafafa] border border-[#f0f0f0] rounded-lg relative group"
                >
                  {/* Product Thumbnail */}
                  <div className="relative w-16 h-16 bg-white border border-[#e6e6e6] rounded overflow-hidden shrink-0">
                    <Image
                      src={item.product.image.src}
                      alt={item.product.name}
                      fill
                      sizes="64px"
                      className="object-contain p-1"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/products/${item.product.slug || item.product.id}`}
                      onClick={closeCart}
                      className="text-xs font-semibold text-[#232323] hover:text-[#00a9df] line-clamp-2 transition-colors"
                    >
                      {item.product.name}
                    </Link>

                    <div className="text-xs font-bold text-[#e95144] mt-1">
                      Rs. {itemUnitPrice.toLocaleString('en-PK')}.00
                    </div>

                    {/* Gift Add-on Badges */}
                    {item.giftOptions && (item.giftOptions.giftWrap || item.giftOptions.giftCard) && (
                      <div className="mt-1 space-y-0.5">
                        <div className="flex flex-wrap gap-1">
                          {item.giftOptions.giftWrap && (
                            <span className="inline-flex items-center gap-1 text-xs bg-[#fff0f3] text-[#f43f5e] font-semibold px-1.5 py-0.5 rounded border border-[#fecdd3]">
                              🎁 Gift Wrap (+Rs. 250/-)
                            </span>
                          )}
                          {item.giftOptions.giftCard && (
                            <span className="inline-flex items-center gap-1 text-xs bg-[#e0f2fe] text-[#0284c7] font-semibold px-1.5 py-0.5 rounded border border-[#bae6fd]">
                              💌 Gift Card (+Rs. 200/-)
                            </span>
                          )}
                        </div>
                        {item.giftOptions.giftCardNote && (
                          <p className="text-xs text-[#64748b] italic truncate max-w-[220px]">
                            "{item.giftOptions.giftCardNote}"
                          </p>
                        )}
                      </div>
                    )}

                    {/* Quantity controls */}
                    <div className="flex items-center space-x-2 mt-2">
                      <div className="flex items-center border border-[#d0d0d0] rounded bg-white">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1, index)}
                          aria-label="Decrease quantity"
                          className="flex h-9 w-9 items-center justify-center text-sm text-[#555555] hover:bg-[#f0f0f0] font-bold"
                        >
                          -
                        </button>
                        <span className="min-w-[28px] px-1 text-center text-xs font-semibold text-[#232323]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1, index)}
                          aria-label="Increase quantity"
                          className="flex h-9 w-9 items-center justify-center text-sm text-[#555555] hover:bg-[#f0f0f0] font-bold"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => removeFromCart(item.product.id, index)}
                    className="flex h-11 w-11 shrink-0 items-center justify-center text-[#999999] hover:text-[#e95144] transition-colors"
                    title="Remove item"
                    aria-label={`Remove ${item.product.name} from cart`}
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" />
                    </svg>
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Summary & Checkout */}
        {cartItems.length > 0 && (
          <div className="p-4 border-t border-[#e6e6e6] bg-[#fafafa] space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-[#555555]">Subtotal:</span>
              <span className="font-bold text-base text-[#e95144]">
                Rs. {subtotal.toLocaleString('en-PK')}.00
              </span>
            </div>
            <p className="text-xs text-[#888888]">Taxes and shipping calculated at checkout.</p>

            <div className="space-y-2 pt-1">
              <Link
                href="/cart"
                onClick={closeCart}
                className="block text-center w-full bg-white text-[#232323] border border-[#232323] hover:bg-[#232323] hover:text-white text-xs font-bold py-2.5 uppercase tracking-wider rounded-full transition-colors"
              >
                View Shopping Cart
              </Link>
              <button
                type="button"
                onClick={() => {
                  closeCart();
                  router.push('/checkout');
                }}
                className="block text-center w-full bg-gradient-to-r from-[#00a9df] to-[#008ec0] hover:from-[#008ec0] hover:to-[#0077a8] text-white text-xs font-bold py-3 uppercase tracking-wider rounded-full shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer"
              >
                PROCEED TO CHECKOUT
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
