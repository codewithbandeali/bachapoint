'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Gift, Lock, Mail, Minus, PartyPopper, Plus, ShoppingBag, Trash2, Truck } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { useCart } from '@/context/CartContext';

const rs = (n: number) => `Rs. ${n.toLocaleString('en-PK')}.00`;

export default function CartPage() {
  const { cartItems, isLoaded, removeFromCart, updateQuantity, clearCart, subtotal, totalQuantity } = useCart();

  const freeShippingThreshold = 4999;
  const amountNeeded = Math.max(0, freeShippingThreshold - subtotal);
  const progressPercent = Math.min(100, (subtotal / freeShippingThreshold) * 100);
  const shipping = amountNeeded === 0 ? 0 : 99;

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />

      <main className="flex-1 pb-14 pt-4 md:pt-6">
        <div className="extrokids-container">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-[14px] text-[#515B6B]">
            <Link href="/" className="hover:text-[#B98200] hover:underline">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="font-semibold text-[#172033]">Shopping cart</span>
          </nav>

          {/* Page banner */}
          <div className="mb-6 rounded-[20px] bg-gradient-to-r from-[#F2E8FF] via-[#FFE5F1] to-[#FFF3C4] px-6 py-6 md:px-10 md:py-8">
            <h1 className="font-poppins text-[28px] font-extrabold leading-tight text-[#172033] md:text-[36px]">
              Your shopping cart{isLoaded && totalQuantity > 0 ? ` (${totalQuantity})` : ''}
            </h1>
            <p className="mt-1 text-[16px] text-[#515B6B]">Let&apos;s make your little one&apos;s day even brighter!</p>
          </div>

          {!isLoaded ? (
            <div className="mx-auto max-w-lg rounded-[16px] border border-[#EAEDEF] bg-white p-16 text-center shadow-[0_2px_6px_rgba(20,30,50,.06)]">
              <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#F6B900] border-t-transparent" />
              <p className="mt-4 text-[15px] font-semibold text-[#515B6B]" role="status">Loading your shopping cart...</p>
            </div>
          ) : cartItems.length === 0 ? (
            <div className="mx-auto max-w-lg rounded-[16px] border border-[#EAEDEF] bg-white p-10 text-center shadow-[0_2px_6px_rgba(20,30,50,.06)] md:p-12">
              <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#FFF3C4] text-[#B98200]">
                <ShoppingBag className="h-10 w-10" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <h2 className="mt-5 font-poppins text-[22px] font-bold text-[#172033]">Your cart is empty</h2>
              <p className="mx-auto mt-2 max-w-sm text-[15px] text-[#515B6B]">
                Looks like you haven&apos;t added anything yet. Explore our toys, books and craft supplies.
              </p>
              <Link href="/collections/all" className="btn-yellow mt-6 h-12 px-8">
                Continue shopping
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
              {/* Items */}
              <div className="space-y-5 lg:col-span-2">
                {/* Free shipping progress */}
                <div className="rounded-[12px] border border-[#CFE9F7] bg-[#EFF8FF] p-4">
                  <p className="mb-2 flex items-center justify-center gap-2 text-center text-[15px] font-semibold text-[#172033]" role="status">
                    {amountNeeded > 0 ? (
                      <>
                        <Truck className="h-5 w-5 text-[#087BC0]" aria-hidden="true" />
                        <span>Add <strong>{rs(amountNeeded)}</strong> more to get <strong>free shipping</strong></span>
                      </>
                    ) : (
                      <>
                        <PartyPopper className="h-5 w-5 text-[#168A52]" aria-hidden="true" />
                        <strong>You&apos;ve qualified for free shipping!</strong>
                      </>
                    )}
                  </p>
                  <div
                    className="h-2.5 w-full overflow-hidden rounded-full bg-white"
                    role="progressbar"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={Math.round(progressPercent)}
                    aria-label="Progress toward free shipping"
                  >
                    <div className="h-full rounded-full bg-[#F6B900] transition-all duration-500" style={{ width: `${progressPercent}%` }} />
                  </div>
                </div>

                <div className="overflow-hidden rounded-[16px] border border-[#EAEDEF] bg-white shadow-[0_2px_6px_rgba(20,30,50,.06)]">
                  <div className="hidden grid-cols-12 gap-4 border-b border-[#EAEDEF] bg-[#E4F5FF] px-5 py-3 text-[14px] font-extrabold text-[#172033] sm:grid">
                    <div className="col-span-4">Product</div>
                    <div className="col-span-2 text-center">Price</div>
                    <div className="col-span-3 text-center">Quantity</div>
                    <div className="col-span-3 text-right pr-12">Total</div>
                  </div>

                  <ul className="divide-y divide-[#EAEDEF]">
                    {cartItems.map((item, index) => {
                      const itemUnitPrice = item.product.price + (item.giftOptions?.giftPrice || 0);
                      const itemTotal = itemUnitPrice * item.quantity;
                      return (
                        <li key={`${item.product.id}-${index}`} className="grid grid-cols-1 items-center gap-3 p-4 sm:grid-cols-12 sm:gap-4 sm:px-5">
                          <div className="flex items-center gap-4 sm:col-span-4">
                            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-[8px] border border-[#EAEDEF] bg-[#FAFBFC]">
                              <Image src={item.product.image.src} alt={item.product.name} fill sizes="80px" className="object-contain p-1.5" />
                            </div>
                            <div className="min-w-0">
                              <Link
                                href={`/products/${item.product.slug || item.product.id}`}
                                className="line-clamp-2 text-[15px] font-semibold leading-snug text-[#172033] transition-colors hover:text-[#B98200]"
                              >
                                {item.product.name}
                              </Link>

                              {item.giftOptions && (item.giftOptions.giftWrap || item.giftOptions.giftCard) && (
                                <div className="mt-1.5 space-y-1">
                                  <div className="flex flex-wrap gap-1.5">
                                    {item.giftOptions.giftWrap && (
                                      <span className="inline-flex items-center gap-1 rounded-full bg-[#FFE5F1] px-2.5 py-0.5 text-[12px] font-bold text-[#C9196C]">
                                        <Gift className="h-3.5 w-3.5" aria-hidden="true" /> Gift wrap (+Rs. 250)
                                      </span>
                                    )}
                                    {item.giftOptions.giftCard && (
                                      <span className="inline-flex items-center gap-1 rounded-full bg-[#E4F5FF] px-2.5 py-0.5 text-[12px] font-bold text-[#1877C9]">
                                        <Mail className="h-3.5 w-3.5" aria-hidden="true" /> Gift card (+Rs. 200)
                                      </span>
                                    )}
                                  </div>
                                  {item.giftOptions.giftCardNote && (
                                    <p className="max-w-[260px] truncate text-[13px] italic text-[#515B6B]">&ldquo;{item.giftOptions.giftCardNote}&rdquo;</p>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center justify-between text-[15px] font-bold text-[#172033] sm:col-span-2 sm:justify-center">
                            <span className="font-normal text-[#515B6B] sm:hidden">Price</span>
                            <span>{rs(itemUnitPrice)}</span>
                          </div>

                          <div className="flex items-center justify-between sm:col-span-3 sm:justify-center">
                            <span className="text-[15px] text-[#515B6B] sm:hidden">Quantity</span>
                            <div className="flex items-center overflow-hidden rounded-[8px] border border-[#DCE1E8] bg-white" role="group" aria-label={`Quantity for ${item.product.name}`}>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.product.id, item.quantity - 1, index)}
                                aria-label="Decrease quantity"
                                className="flex h-11 w-11 cursor-pointer items-center justify-center text-[#172033] transition-colors hover:bg-[#F5F7FA]"
                              >
                                <Minus className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                              </button>
                              <span aria-live="polite" className="flex h-11 min-w-[44px] items-center justify-center border-x border-[#EAEDEF] text-[16px] font-extrabold text-[#172033]">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.product.id, item.quantity + 1, index)}
                                aria-label="Increase quantity"
                                className="flex h-11 w-11 cursor-pointer items-center justify-center text-[#172033] transition-colors hover:bg-[#F5F7FA]"
                              >
                                <Plus className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                              </button>
                            </div>
                          </div>

                          <div className="flex items-center justify-between gap-3 sm:col-span-3 sm:justify-end">
                            <span className="text-[15px] text-[#515B6B] sm:hidden">Total</span>
                            <span className="whitespace-nowrap text-[16px] font-extrabold text-[#172033]">{rs(itemTotal)}</span>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.product.id, index)}
                              aria-label={`Remove ${item.product.name} from cart`}
                              title="Remove item"
                              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#687386] transition-colors hover:bg-[#FFE5E8] hover:text-[#D92D36]"
                            >
                              <Trash2 className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                            </button>
                          </div>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EAEDEF] bg-[#FAFBFC] px-5 py-4">
                    <Link href="/collections/all" className="btn-secondary-extrokids h-11">
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Continue shopping
                    </Link>
                    <button
                      type="button"
                      onClick={clearCart}
                      className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-[8px] px-3 text-[14px] font-bold text-[#515B6B] transition-colors hover:bg-[#FFE5E8] hover:text-[#D92D36]"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" /> Clear cart
                    </button>
                  </div>
                </div>
              </div>

              {/* Order summary */}
              <aside className="lg:col-span-1" aria-label="Order summary">
                <div className="overflow-hidden rounded-[16px] border border-[#EAEDEF] bg-white shadow-[0_4px_12px_rgba(20,30,50,.08)] lg:sticky lg:top-24">
                  <h2 className="bg-[#102B57] px-6 py-4 font-poppins text-[18px] font-bold text-white">Order summary</h2>

                  <div className="space-y-4 p-6">
                    <dl className="space-y-3 text-[15px]">
                      <div className="flex justify-between text-[#515B6B]">
                        <dt>Subtotal ({totalQuantity} {totalQuantity === 1 ? 'item' : 'items'})</dt>
                        <dd className="font-bold text-[#172033]">{rs(subtotal)}</dd>
                      </div>
                      <div className="flex justify-between text-[#515B6B]">
                        <dt>Estimated shipping</dt>
                        <dd className={`font-bold ${shipping === 0 ? 'text-[#168A52]' : 'text-[#172033]'}`}>{shipping === 0 ? 'Free' : rs(shipping)}</dd>
                      </div>
                    </dl>

                    <div className="flex items-center justify-between rounded-[12px] bg-[#FFF0F6] px-4 py-3">
                      <span className="text-[17px] font-extrabold text-[#172033]">Total</span>
                      <span className="text-[22px] font-extrabold text-[#C9196C]">{rs(subtotal + shipping)}</span>
                    </div>

                    <Link href="/checkout" className="btn-yellow h-[52px] w-full text-[16px]">
                      <Lock className="h-5 w-5" aria-hidden="true" />
                      Proceed to checkout
                      <ArrowRight className="h-5 w-5" aria-hidden="true" />
                    </Link>

                    <div className="rounded-[12px] border border-[#CFE9F7] bg-[#EFF8FF] p-3 text-center">
                      <p className="text-[14px] font-bold text-[#172033]">
                        <span className="mr-1.5 rounded-full bg-[#087BC0] px-2 py-0.5 text-[12px] font-extrabold text-white">5% off</span>
                        Pay via bank transfer &amp; get it faster
                      </p>
                      <p className="mt-1 text-[13px] text-[#515B6B]">Applies to bank deposit orders</p>
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
