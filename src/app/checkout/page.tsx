'use client';

import React, { useMemo, useRef, useState } from 'react';
import type { ChangeEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  Check,
  CheckCircle2,
  ChevronRight,
  CreditCard,
  Gift,
  Home,
  Lock,
  Mail,
  MapPin,
  PackageCheck,
  Phone,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  Wallet,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { useCart } from '@/context/CartContext';
import { CITIES, PK_MOBILE_RE, PROVINCES, normalisePkPhone } from '@/lib/locations';

type PaymentMethod = 'cod' | 'bank_deposit'; // only methods that really work today
type BillingType = 'same' | 'different';
type DeliverySpeed = 'standard' | 'express';
type CheckoutStep = 'shipping' | 'payment' | 'review';

type CheckoutForm = {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  province: string;
  city: string;
  cityOther: string;
  postalCode: string;
  notes: string;
};

type BillingForm = {
  fullName: string;
  address: string;
  city: string;
  postalCode: string;
  phone: string;
};

type OrderReceipt = {
  orderId: string;
  customerName: string;
  city: string;
  phone: string;
  itemCount: number;
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
  paymentLabel: string;
  deliveryLabel: string;
  billingSummary: string;
};

const FREE_SHIPPING_THRESHOLD = 4999;

const initialForm: CheckoutForm = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  province: '',
  city: '',
  cityOther: '',
  postalCode: '',
  notes: '',
};

const initialBillingForm: BillingForm = {
  fullName: '',
  address: '',
  city: '',
  postalCode: '',
  phone: '',
};

const cityOptions = CITIES;

const stepDetails: Array<{ id: CheckoutStep; label: string; Icon: LucideIcon }> = [
  { id: 'shipping', label: 'Delivery', Icon: Truck },
  { id: 'payment', label: 'Payment', Icon: CreditCard },
  { id: 'review', label: 'Review', Icon: PackageCheck },
];

function formatCurrency(amount: number) {
  return `Rs. ${amount.toLocaleString('en-PK')}.00`;
}

export default function CheckoutPage() {
  const { cartItems, isLoaded, subtotal, totalQuantity, clearCart } = useCart();
  const [currentStep, setCurrentStep] = useState<CheckoutStep>('shipping');
  const [formData, setFormData] = useState<CheckoutForm>(initialForm);
  const [formErrors, setFormErrors] = useState<Partial<Record<keyof CheckoutForm, string>>>({});
  
  // Billing Address State
  const [billingType, setBillingType] = useState<BillingType>('same');
  const [billingForm, setBillingForm] = useState<BillingForm>(initialBillingForm);
  const [billingErrors, setBillingErrors] = useState<Partial<Record<keyof BillingForm, string>>>({});

  const [deliverySpeed, setDeliverySpeed] = useState<DeliverySpeed>('standard');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [isProcessing, setIsProcessing] = useState(false);
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);
  const [submitError, setSubmitError] = useState('');
  const submittingRef = useRef(false);
  const [honeypot, setHoneypot] = useState(''); // bots fill this hidden field, people never see it

  const amountToFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const freeShippingProgress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const standardShipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 99;
  const shippingCost = deliverySpeed === 'express' ? 249 : standardShipping;
  
  // 5% discount for Bank Deposit
  const bankTransferDiscount = paymentMethod === 'bank_deposit' ? Math.round(subtotal * 0.05) : 0;
  const grandTotal = subtotal + shippingCost - bankTransferDiscount;

  const paymentLabels: Record<PaymentMethod, string> = {
    cod: 'Cash on Delivery (COD)',
    bank_deposit: 'Bank Deposit (5% OFF)',
  };

  const activeStepIndex = stepDetails.findIndex((step) => step.id === currentStep);

  const deliveryOptions = useMemo(
    () => [
      {
        id: 'standard' as const,
        label: 'Standard Delivery',
        description: 'Arrives in 2-4 business days across Pakistan',
        price: standardShipping,
        Icon: Truck,
      },
      {
        id: 'express' as const,
        label: 'Express Priority Dispatch',
        description: 'Dispatched in 24 hours (1-2 business days)',
        price: 249,
        Icon: Sparkles,
      },
    ],
    [standardShipping]
  );

  const handleInputChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setFormErrors((current) => ({ ...current, [name]: undefined }));
  };

  const handleBillingInputChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = event.target;
    setBillingForm((current) => ({ ...current, [name]: value }));
    setBillingErrors((current) => ({ ...current, [name]: undefined }));
  };

  const validateShipping = () => {
    const nextErrors: Partial<Record<keyof CheckoutForm, string>> = {};

    if (formData.fullName.trim().length < 2) nextErrors.fullName = 'Please enter your full name.';
    if (!PK_MOBILE_RE.test(normalisePkPhone(formData.phone))) nextErrors.phone = 'Enter a valid mobile number, e.g. 0312 3456789 or +92 312 3456789.';
    if (!formData.address.trim()) nextErrors.address = 'Please enter your complete delivery address.';
    if (!formData.province) nextErrors.province = 'Please select your province.';
    if (!formData.city.trim()) nextErrors.city = 'Please select your destination city.';
    else if (formData.city === 'Other' && formData.cityOther.trim().length < 2) nextErrors.cityOther = 'Please enter your city.';
    if (formData.email && !/^\S+@\S+\.\S+$/.test(formData.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    setFormErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const validateBilling = () => {
    if (billingType === 'same') return true;

    const nextBillingErrors: Partial<Record<keyof BillingForm, string>> = {};
    if (!billingForm.fullName.trim()) nextBillingErrors.fullName = 'Full name is required.';
    if (!billingForm.address.trim()) nextBillingErrors.address = 'Billing address is required.';
    if (!billingForm.city.trim()) nextBillingErrors.city = 'Please select your city.';

    setBillingErrors(nextBillingErrors);
    return Object.keys(nextBillingErrors).length === 0;
  };

  const goToNextStep = () => {
    if (currentStep === 'shipping') {
      if (!validateShipping()) return;
      setCurrentStep('payment');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (currentStep === 'payment') {
      if (!validateBilling()) return;
      setCurrentStep('review');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const goToPreviousStep = () => {
    if (currentStep === 'payment') {
      setCurrentStep('shipping');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (currentStep === 'review') {
      setCurrentStep('payment');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePlaceOrder = async () => {
    if (isProcessing || submittingRef.current) return;
    if (!validateShipping()) {
      setCurrentStep('shipping');
      return;
    }
    if (!validateBilling()) {
      setCurrentStep('payment');
      return;
    }

    setSubmitError('');
    submittingRef.current = true;
    setIsProcessing(true);

    try {
      // Only ids and quantities are sent for items: the server looks up names and
      // prices itself, so a tampered cart cannot change what is charged.
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          website: honeypot,
          customer: formData,
          billing: { type: billingType, ...billingForm },
          deliverySpeed,
          paymentMethod,
          items: cartItems.map((item) => ({
            id: item.product.id,
            quantity: item.quantity,
            giftWrap: Boolean(item.giftOptions?.giftWrap),
            giftCard: Boolean(item.giftOptions?.giftCard),
            giftCardNote: item.giftOptions?.giftCardNote || '',
          })),
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.ok) {
        if (response.status === 422 && data?.fields) {
          const fields = data.fields as Record<string, string>;
          const shippingKeys: Array<keyof CheckoutForm> = ['fullName', 'phone', 'email', 'address', 'province', 'city', 'cityOther', 'postalCode'];
          const shippingErrors: Partial<Record<keyof CheckoutForm, string>> = {};
          for (const key of shippingKeys) if (fields[key]) shippingErrors[key] = fields[key];
          if (Object.keys(shippingErrors).length > 0) {
            setFormErrors(shippingErrors);
            setCurrentStep('shipping');
          }
          setSubmitError(fields.items || 'Please check the highlighted details and try again.');
        } else if (response.status === 429) {
          setSubmitError('Too many attempts. Please wait a few minutes and try again.');
        } else if (response.status === 503) {
          setSubmitError('Online ordering is temporarily unavailable. Your cart is saved - please try again shortly or contact us on WhatsApp.');
        } else {
          setSubmitError('We could not place your order. Please try again.');
        }
        return;
      }

      const billingSummary =
        billingType === 'same'
          ? 'Same as shipping address'
          : `${billingForm.fullName}, ${billingForm.address}, ${billingForm.city}`;

      // Totals shown on the receipt are the ones the server calculated.
      setReceipt({
        orderId: String(data.orderId),
        customerName: formData.fullName.trim(),
        city: formData.city === 'Other' ? formData.cityOther.trim() : formData.city,
        phone: formData.phone.trim(),
        itemCount: totalQuantity,
        subtotal: Number(data.totals.subtotal),
        shipping: Number(data.totals.shipping),
        discount: Number(data.totals.discount),
        total: Number(data.totals.total),
        paymentLabel: paymentLabels[paymentMethod],
        deliveryLabel: deliverySpeed === 'express' ? 'Express Priority (1-2 Days)' : 'Standard Delivery (2-4 Days)',
        billingSummary,
      });
      clearCart();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setSubmitError('Network problem. Please check your connection and try again.');
    } finally {
      submittingRef.current = false;
      setIsProcessing(false);
    }
  };

  // ── ORDER SUCCESS SCREEN ──
  if (receipt) {
    return (
      <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#f0f9ff] via-[#f8fbff] to-[#ffffff]">
        <Header />
        <main className="flex-1 px-4 py-12 sm:py-16">
          <div className="mx-auto max-w-2xl">
            {/* Animated Celebration Icon */}
            <div className="text-center mb-8">
              <div className="relative mx-auto w-24 h-24 mb-4">
                <div className="absolute inset-0 bg-[#1877C9]/20 rounded-full animate-ping" />
                <div className="relative w-24 h-24 bg-gradient-to-br from-[#1877C9] to-[#0F5FA8] rounded-full flex items-center justify-center shadow-xl shadow-[#F6B900]/30 text-white">
                  <CheckCircle2 className="w-12 h-12 stroke-[2.5]" />
                </div>
              </div>
              <span className="inline-block bg-[#e0f6fc] text-[#1877C9] text-[13px] font-bold px-3 py-1 rounded-full mb-2">
                Order Placed Successfully
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#232323]">
                Thank You, {receipt.customerName}! 🎉
              </h1>
              <p className="mt-2 text-sm text-[#666666]">
                Your order <strong className="text-[#1877C9]">{receipt.orderId}</strong> has been received and is being prepared for dispatch.
              </p>
            </div>

            {/* Receipt Summary Card */}
            <div className="bg-white rounded-2xl border border-[#dcecf5] shadow-lg overflow-hidden p-6 sm:p-8 space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#f8fbfe] border border-[#e8f1f7] rounded-xl p-4 text-center">
                <div>
                  <p className="text-[12px] font-bold text-[#888888] ">Order ID</p>
                  <p className="text-[13px] sm:text-sm font-extrabold text-[#232323] mt-0.5">{receipt.orderId}</p>
                </div>
                <div>
                  <p className="text-[12px] font-bold text-[#888888] ">Payment</p>
                  <p className="text-[13px] sm:text-sm font-extrabold text-[#1877C9] mt-0.5 truncate">{receipt.paymentLabel}</p>
                </div>
                <div>
                  <p className="text-[12px] font-bold text-[#888888] ">Destination</p>
                  <p className="text-[13px] sm:text-sm font-extrabold text-[#232323] mt-0.5">{receipt.city}</p>
                </div>
                <div>
                  <p className="text-[12px] font-bold text-[#888888] ">Estimated Delivery</p>
                  <p className="text-[13px] sm:text-sm font-extrabold text-[#232323] mt-0.5">2-4 Business Days</p>
                </div>
              </div>

              {receipt.discount > 0 && (
                <div className="bg-gradient-to-r from-[#e0f6fc] to-[#e8faee] border border-[#b8eaf5] rounded-xl p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#1877C9] flex items-center justify-center text-white shrink-0 shadow">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[13px] font-bold text-[#232323]">5% Bank Deposit Discount Applied!</p>
                    <p className="text-[13px] text-[#555555]">
                      You saved <strong>{formatCurrency(receipt.discount)}</strong> on this order. We will contact you on your phone number with our bank account details; your order is dispatched once payment is confirmed.
                    </p>
                  </div>
                </div>
              )}

              {/* Price Details */}
              <div className="space-y-2.5 text-[13px] sm:text-sm border-t border-[#f0f4f8] pt-4">
                <div className="flex justify-between text-[#666666]">
                  <span>Subtotal ({receipt.itemCount} items)</span>
                  <span className="font-bold text-[#232323]">{formatCurrency(receipt.subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#666666]">
                  <span>Delivery Method</span>
                  <span className="font-bold text-[#232323]">{receipt.deliveryLabel}</span>
                </div>
                <div className="flex justify-between text-[#666666]">
                  <span>Shipping Fee</span>
                  <span className="font-bold text-[#232323]">{receipt.shipping === 0 ? 'FREE' : formatCurrency(receipt.shipping)}</span>
                </div>
                {receipt.discount > 0 && (
                  <div className="flex justify-between text-[#1877C9] font-bold">
                    <span>Bank Deposit Discount (5%)</span>
                    <span>- {formatCurrency(receipt.discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#666666]">
                  <span>Billing Address</span>
                  <span className="font-bold text-[#232323] truncate max-w-[260px]">{receipt.billingSummary}</span>
                </div>
                <div className="flex justify-between items-center text-base sm:text-lg border-t-2 border-[#e8f1f7] pt-3">
                  <span className="font-extrabold text-[#232323] ">Total Amount</span>
                  <span className="font-black text-[#1877C9] text-xl sm:text-2xl">{formatCurrency(receipt.total)}</span>
                </div>
              </div>

              {/* Confirmation SMS notice */}
              <p className="text-center text-[13px] text-[#888888] bg-[#fafcfe] border border-[#e8f1f7] rounded-lg py-2.5 px-4">
                📲 A confirmation SMS and order receipt have been sent to <strong>{receipt.phone}</strong>.
              </p>

              {/* Action Buttons in vibrant Blue */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Link
                  href="/"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#F6B900] hover:bg-[#E5A900] active:bg-[#CC9700] text-[#172033] py-3.5 px-6 text-[13px] sm:text-sm font-bold shadow-lg shadow-[#F6B900]/25 hover:shadow-xl hover:shadow-[#F6B900]/35 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer text-center"
                >
                  Continue Shopping
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/collections/all"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#d5eaf5] bg-white hover:border-[#1877C9] hover:bg-[#f0f9ff] text-[#1877C9] py-3.5 px-6 text-[13px] sm:text-sm font-bold transition-all duration-200 cursor-pointer text-center"
                >
                  Browse Toys Catalog
                </Link>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // ── HYDRATION / LOADING SCREEN ──
  if (!isLoaded) {
    return (
      <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#f0f9ff] via-[#f8fbff] to-[#ffffff]">
        <Header />
        <main className="flex-1 px-4 py-20 flex items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <div className="w-10 h-10 border-4 border-[#1877C9] border-t-transparent rounded-full animate-spin" />
            <p className="text-[13px] text-[#777777] font-medium">Loading your secure checkout...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // ── EMPTY CART SCREEN ──
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#f0f9ff] via-[#f8fbff] to-[#ffffff]">
        <Header />
        <main className="flex-1 px-4 py-16 flex items-center justify-center">
          <div className="mx-auto max-w-md w-full rounded-2xl border border-[#dcecf5] bg-white p-8 text-center shadow-lg sm:p-12 space-y-5">
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#f0f9ff] text-[#1877C9] border-2 border-[#d5eaf5]">
              <ShoppingBag className="h-12 w-12" aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-[#232323]">
                Your Shopping Cart is Empty
              </h1>
              <p className="mt-2 text-[13px] sm:text-sm leading-relaxed text-[#777777]">
                Add some exciting toys, puzzles, or educational kits to your cart before proceeding to checkout.
              </p>
            </div>
            <Link
              href="/"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F6B900] hover:bg-[#E5A900] active:bg-[#CC9700] text-[#172033] py-3.5 px-8 text-[13px] sm:text-sm font-bold shadow-lg shadow-[#F6B900]/25 hover:shadow-xl hover:shadow-[#F6B900]/35 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
            >
              Explore Products
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // ── MAIN CHECKOUT PAGE ──
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#f0f9ff] via-[#f8fbff] to-[#ffffff]">
      <Header />

      <main className="flex-1 py-6 sm:py-10">
        <div className="max-w-[1370px] mx-auto px-4 xl:px-8">
          {/* Breadcrumb Navigation */}
          <nav className="text-[13px] text-[#888888] flex items-center space-x-2 mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-[#1877C9] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#ccc]" />
            <Link href="/cart" className="hover:text-[#1877C9] transition-colors">Shopping Cart</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#ccc]" />
            <span className="text-[#232323] font-semibold">Secure Checkout</span>
          </nav>

          {/* Stepper Wizard Header */}
          <div className="bg-white rounded-2xl border border-[#dcecf5] p-4 sm:p-6 mb-8 shadow-sm">
            <div className="flex items-center justify-between max-w-xl mx-auto">
              {stepDetails.map((step, index) => {
                const isComplete = index < activeStepIndex;
                const isActive = index === activeStepIndex;
                return (
                  <React.Fragment key={step.id}>
                    <button
                      type="button"
                      onClick={() => {
                        if (index < activeStepIndex) {
                          setCurrentStep(step.id);
                        }
                      }}
                      className={`flex flex-col items-center gap-1.5 cursor-pointer transition-all ${
                        index <= activeStepIndex ? 'opacity-100' : 'opacity-40'
                      }`}
                    >
                      <div
                        className={`w-11 h-11 sm:w-14 sm:h-14 rounded-full flex items-center justify-center text-sm sm:text-base font-bold transition-all duration-300 ${
                          isComplete
                            ? 'bg-[#F6B900] text-[#172033] shadow-md'
                            : isActive
                              ? 'bg-[#F6B900] text-[#172033] shadow-lg ring-4 ring-[#F6B900]/30 scale-105'
                              : 'bg-[#f0f4f8] text-[#888888]'
                        }`}
                      >
                        {isComplete ? (
                          <Check className="w-5 h-5 sm:w-6 sm:h-6 stroke-[3]" />
                        ) : (
                          <step.Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                        )}
                      </div>
                      <span
                        className={`text-[12px] sm:text-[13px] font-bold ${
                          isActive ? 'text-[#1877C9]' : isComplete ? 'text-[#232323]' : 'text-[#999999]'
                        }`}
                      >
                        {step.label}
                      </span>
                    </button>
                    {index < stepDetails.length - 1 && (
                      <div className="flex-1 mx-2 sm:mx-4">
                        <div className="h-1 rounded-full bg-[#e8eff5] overflow-hidden">
                          <div
                            className={`h-full rounded-full bg-[#F6B900] transition-all duration-500 ${
                              isComplete ? 'w-full' : 'w-0'
                            }`}
                          />
                        </div>
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            {/* ── LEFT COLUMN: MAIN STEPS ── */}
            <div className="lg:col-span-7 xl:col-span-8 space-y-6">

              {/* STEP 1: DELIVERY / SHIPPING DETAILS */}
              {currentStep === 'shipping' && (
                <section className="bg-white rounded-2xl border border-[#dcecf5] shadow-sm overflow-hidden">
                  <div className="bg-[#102B57] px-5 sm:px-6 py-4 flex items-center justify-between text-white">
                    <div>
                      <h2 className="text-white text-sm sm:text-base font-extrabold flex items-center gap-2">
                        <MapPin className="w-5 h-5" /> Shipping Address & Delivery
                      </h2>
                      <p className="text-[13px] text-white/80 mt-0.5">
                        Please provide your full address for doorstep delivery in Pakistan.
                      </p>
                    </div>
                    <span className="text-[13px] font-bold bg-white/20 px-2.5 py-1 rounded-full">
                      Step 1 of 3
                    </span>
                  </div>

                  <div className="p-5 sm:p-7 space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                      {/* Full Name */}
                      <div className="sm:col-span-2">
                        <label className="block text-[13px] font-bold text-[#444444] mb-1.5">
                          Full Name <span className="text-[#e95144]">*</span>
                        </label>
                        <input
                          type="text"
                          name="fullName" maxLength={80} autoComplete="name"
                          value={formData.fullName}
                          onChange={handleInputChange}
                          placeholder="e.g. Muhammad Ahmed"
                          className={`w-full rounded-xl border-2 px-4 py-3 text-sm text-[#232323] outline-none transition-all bg-[#fafcfe] ${
                            formErrors.fullName
                              ? 'border-[#e95144] bg-[#fff5f5]'
                              : 'border-[#e8eff5] focus:border-[#1877C9] focus:ring-2 focus:ring-[#1877C9]/10'
                          }`}
                        />
                        {formErrors.fullName && (
                          <p className="text-[13px] font-semibold text-[#e95144] mt-1">{formErrors.fullName}</p>
                        )}
                      </div>

                      {/* Phone Number */}
                      <div>
                        <label className="block text-[13px] font-bold text-[#444444] mb-1.5">
                          Phone Number (For Delivery SMS) <span className="text-[#e95144]">*</span>
                        </label>
                        <input
                          type="tel"
                          name="phone" maxLength={20} autoComplete="tel" inputMode="tel"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="03XX-XXXXXXX"
                          className={`w-full rounded-xl border-2 px-4 py-3 text-sm text-[#232323] outline-none transition-all bg-[#fafcfe] ${
                            formErrors.phone
                              ? 'border-[#e95144] bg-[#fff5f5]'
                              : 'border-[#e8eff5] focus:border-[#1877C9] focus:ring-2 focus:ring-[#1877C9]/10'
                          }`}
                        />
                        {formErrors.phone && (
                          <p className="text-[13px] font-semibold text-[#e95144] mt-1">{formErrors.phone}</p>
                        )}
                      </div>

                      {/* Email Address */}
                      <div>
                        <label className="block text-[13px] font-bold text-[#444444] mb-1.5">
                          Email Address <span className="text-[12px] text-[#888888] font-normal lowercase">(optional receipt)</span>
                        </label>
                        <input
                          type="email"
                          name="email" maxLength={120} autoComplete="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="ahmed@example.com"
                          className="w-full rounded-xl border-2 border-[#e8eff5] px-4 py-3 text-sm text-[#232323] outline-none transition-all bg-[#fafcfe] focus:border-[#1877C9] focus:ring-2 focus:ring-[#1877C9]/10"
                        />
                        {formErrors.email && (
                          <p className="text-[13px] font-semibold text-[#e95144] mt-1">{formErrors.email}</p>
                        )}
                      </div>

                      {/* Province */}
                      <div>
                        <label htmlFor="co-province" className="block text-[13px] font-bold text-[#444444] mb-1.5">
                          Province <span className="text-[#e95144]">*</span>
                        </label>
                        <select
                          id="co-province"
                          name="province"
                          autoComplete="address-level1"
                          value={formData.province}
                          onChange={handleInputChange}
                          aria-invalid={!!formErrors.province}
                          className={`w-full rounded-xl border-2 px-4 py-3 text-sm text-[#232323] outline-none transition-all bg-[#fafcfe] cursor-pointer ${
                            formErrors.province
                              ? 'border-[#e95144] bg-[#fff5f5]'
                              : 'border-[#e8eff5] focus:border-[#1877C9] focus:ring-2 focus:ring-[#1877C9]/10'
                          }`}
                        >
                          <option value="">Select province</option>
                          {PROVINCES.map((prov) => (
                            <option key={prov} value={prov}>
                              {prov}
                            </option>
                          ))}
                        </select>
                        {formErrors.province && (
                          <p role="alert" className="text-[13px] font-semibold text-[#e95144] mt-1">{formErrors.province}</p>
                        )}
                      </div>

                      {/* City Dropdown */}
                      <div>
                        <label className="block text-[13px] font-bold text-[#444444] mb-1.5">
                          City <span className="text-[#e95144]">*</span>
                        </label>
                        <select
                          name="city" autoComplete="address-level2"
                          value={formData.city}
                          onChange={handleInputChange}
                          className={`w-full rounded-xl border-2 px-4 py-3 text-sm text-[#232323] outline-none transition-all bg-[#fafcfe] cursor-pointer ${
                            formErrors.city
                              ? 'border-[#e95144] bg-[#fff5f5]'
                              : 'border-[#e8eff5] focus:border-[#1877C9] focus:ring-2 focus:ring-[#1877C9]/10'
                          }`}
                        >
                          <option value="">Select Destination City</option>
                          {cityOptions.map((city) => (
                            <option key={city} value={city}>
                              {city}
                            </option>
                          ))}
                        </select>
                        {formErrors.city && (
                          <p className="text-[13px] font-semibold text-[#e95144] mt-1">{formErrors.city}</p>
                        )}
                      </div>

                      {formData.city === 'Other' && (
                        <div>
                          <label htmlFor="co-city-other" className="block text-[13px] font-bold text-[#444444] mb-1.5">
                            Your city <span className="text-[#e95144]">*</span>
                          </label>
                          <input
                            id="co-city-other"
                            type="text"
                            name="cityOther"
                            maxLength={60}
                            value={formData.cityOther}
                            onChange={handleInputChange}
                            placeholder="Type your city"
                            aria-invalid={!!formErrors.cityOther}
                            className={`w-full rounded-xl border-2 px-4 py-3 text-sm text-[#232323] outline-none transition-all bg-[#fafcfe] ${
                              formErrors.cityOther
                                ? 'border-[#e95144] bg-[#fff5f5]'
                                : 'border-[#e8eff5] focus:border-[#1877C9] focus:ring-2 focus:ring-[#1877C9]/10'
                            }`}
                          />
                          {formErrors.cityOther && (
                            <p role="alert" className="text-[13px] font-semibold text-[#e95144] mt-1">{formErrors.cityOther}</p>
                          )}
                        </div>
                      )}

                      {/* Postal Code */}
                      <div>
                        <label className="block text-[13px] font-bold text-[#444444] mb-1.5">
                          Postal Code <span className="text-[12px] text-[#888888] font-normal lowercase">(optional)</span>
                        </label>
                        <input
                          type="text"
                          name="postalCode" maxLength={10} autoComplete="postal-code" inputMode="numeric"
                          value={formData.postalCode}
                          onChange={handleInputChange}
                          placeholder="e.g. 54000"
                          className="w-full rounded-xl border-2 border-[#e8eff5] px-4 py-3 text-sm text-[#232323] outline-none transition-all bg-[#fafcfe] focus:border-[#1877C9] focus:ring-2 focus:ring-[#1877C9]/10"
                        />
                      </div>

                      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                        <label>
                          Leave this field empty
                          <input type="text" name="website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
                        </label>
                      </div>

                      {/* Complete Street Address */}
                      <div className="sm:col-span-2">
                        <label className="block text-[13px] font-bold text-[#444444] mb-1.5">
                          Complete Street Address <span className="text-[#e95144]">*</span>
                        </label>
                        <textarea
                          rows={2}
                          name="address" maxLength={300} autoComplete="street-address"
                          value={formData.address}
                          onChange={handleInputChange}
                          placeholder="House / Apartment number, Street name, Sector / Block, Area landmark"
                          className={`w-full rounded-xl border-2 px-4 py-3 text-sm text-[#232323] outline-none transition-all bg-[#fafcfe] resize-none ${
                            formErrors.address
                              ? 'border-[#e95144] bg-[#fff5f5]'
                              : 'border-[#e8eff5] focus:border-[#1877C9] focus:ring-2 focus:ring-[#1877C9]/10'
                          }`}
                        />
                        {formErrors.address && (
                          <p className="text-[13px] font-semibold text-[#e95144] mt-1">{formErrors.address}</p>
                        )}
                      </div>

                      {/* Special Notes */}
                      <div className="sm:col-span-2">
                        <label className="block text-[13px] font-bold text-[#444444] mb-1.5">
                          Special Instructions / Delivery Notes <span className="text-[12px] text-[#888888] font-normal lowercase">(optional)</span>
                        </label>
                        <input
                          type="text"
                          name="notes" maxLength={300} autoComplete="off"
                          value={formData.notes}
                          onChange={handleInputChange}
                          placeholder="e.g. Call before delivery, Leave at reception, etc."
                          className="w-full rounded-xl border-2 border-[#e8eff5] px-4 py-3 text-sm text-[#232323] outline-none transition-all bg-[#fafcfe] focus:border-[#1877C9] focus:ring-2 focus:ring-[#1877C9]/10"
                        />
                      </div>
                    </div>

                    {/* Delivery Speed Selection */}
                    <div className="pt-3 border-t border-[#f0f4f8]">
                      <p id="delivery-speed-label" className="block text-[13px] font-bold text-[#444444] mb-3">
                        Shipping method
                      </p>
                      <div role="radiogroup" aria-labelledby="delivery-speed-label" className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {deliveryOptions.map((opt) => {
                          const isSelected = deliverySpeed === opt.id;
                          return (
                            <label
                              key={opt.id}
                              className={`flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all cursor-pointer focus-within:ring-2 focus-within:ring-[#1877C9]/40 ${
                                isSelected
                                  ? 'border-[#1877C9] bg-[#f0f9ff] shadow-sm'
                                  : 'border-[#e8eff5] bg-white hover:border-[#b8eaf5]'
                              }`}
                            >
                              <input
                                type="radio"
                                name="deliverySpeed"
                                value={opt.id}
                                checked={isSelected}
                                onChange={() => setDeliverySpeed(opt.id)}
                                className="sr-only"
                              />
                              <div
                                className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                                  isSelected ? 'bg-[#1877C9] text-white' : 'bg-[#f0f4f8] text-[#666666]'
                                }`}
                              >
                                <opt.Icon className="w-5 h-5" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-[13px] sm:text-sm font-bold text-[#232323]">{opt.label}</p>
                                <p className="text-[13px] text-[#777777] leading-tight mt-0.5">{opt.description}</p>
                              </div>
                              <span className="text-[13px] font-extrabold text-[#1877C9] shrink-0">
                                {opt.price === 0 ? 'FREE' : formatCurrency(opt.price)}
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    {/* Blue Buttons Row */}
                    <div className="pt-4 border-t border-[#f0f4f8] flex flex-col-reverse sm:flex-row gap-3">
                      <Link
                        href="/cart"
                        className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#d5eaf5] bg-white hover:border-[#1877C9] hover:bg-[#f0f9ff] text-[#475569] hover:text-[#1877C9] py-3.5 px-6 text-[13px] font-bold transition-all duration-200 cursor-pointer text-center"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Cart
                      </Link>
                      <button
                        type="button"
                        onClick={goToNextStep}
                        className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#F6B900] hover:bg-[#E5A900] active:bg-[#CC9700] text-[#172033] py-3.5 px-6 text-[13px] sm:text-sm font-bold shadow-lg shadow-[#F6B900]/25 hover:shadow-xl hover:shadow-[#F6B900]/35 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
                      >
                        Continue to Payment
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </section>
              )}

              {/* STEP 2: PAYMENT & BILLING ADDRESS (MATCHING USER SCREENSHOT) */}
              {currentStep === 'payment' && (
                <div className="space-y-6">
                  {/* ── 1. PAYMENT ACCORDION CONTAINER ── */}
                  <div className="bg-white rounded-2xl border border-[#dcecf5] shadow-sm p-5 sm:p-7">
                    <div className="mb-4">
                      <h2 className="text-xl font-bold text-[#1f2937]">Payment</h2>
                      <p className="text-[13px] text-[#6b7280] mt-0.5">All transactions are secure and encrypted.</p>
                    </div>

                    <div className="rounded-xl border border-[#d1d5db] overflow-hidden divide-y divide-[#e5e7eb]">
                      {/* Option 1: Cash on Delivery (COD) */}
                      <div>
                        <label
                          onClick={() => setPaymentMethod('cod')}
                          className={`flex items-center gap-3 p-4 cursor-pointer transition-colors ${
                            paymentMethod === 'cod' ? 'bg-[#f0f9ff]/40' : 'hover:bg-gray-50'
                          }`}
                        >
                          <input
                            type="radio"
                            name="paymentMethod"
                            checked={paymentMethod === 'cod'}
                            onChange={() => setPaymentMethod('cod')}
                            className="w-4 h-4 text-[#1877C9] accent-[#1877C9] cursor-pointer"
                          />
                          <span className="text-sm font-semibold text-[#111827]">
                            Cash on Delivery (COD)
                          </span>
                        </label>

                        {/* Expanded COD Details with English & Urdu Notice */}
                        {paymentMethod === 'cod' && (
                          <div className="bg-[#f9fafb] p-4 sm:p-5 border-t border-[#e5e7eb] space-y-3.5 text-[13px] text-[#374151] leading-relaxed animate-in fade-in duration-200">
                            <div className="space-y-1">
                              <p className="font-medium text-[#111827]">Pay in Cash at the time of delivery.</p>
                              <p className="text-[#4b5563]">
                                For COD shipments, if your order total is more than Rs. 10,000, then Rs 300 advance is required!
                              </p>
                            </div>

                            <div dir="rtl" className="space-y-1 text-right pt-2 border-t border-gray-200 font-sans text-[13px] text-[#374151]">
                              <p className="font-semibold text-[#111827]">ڈیلیوری کے وقت کیش میں ادائیگی کریں۔</p>
                              <p className="text-[#4b5563]">
                                اگر آپ کے آرڈر کی کل رقم 10,000 روپے سے زیادہ ہو، تو 300 روپے ایڈوانس درکار ہوں گے۔
                              </p>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Option 4: Bank Deposit (Bank Transfer) */}
                      <div>
                        <label
                          onClick={() => setPaymentMethod('bank_deposit')}
                          className={`flex items-center justify-between p-4 cursor-pointer transition-colors ${
                            paymentMethod === 'bank_deposit' ? 'bg-[#f0f9ff]/40' : 'hover:bg-gray-50'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <input
                              type="radio"
                              name="paymentMethod"
                              checked={paymentMethod === 'bank_deposit'}
                              onChange={() => setPaymentMethod('bank_deposit')}
                              className="w-4 h-4 text-[#1877C9] accent-[#1877C9] cursor-pointer"
                            />
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-sm font-semibold text-[#111827]">Bank Deposit</span>
                              <span className="bg-[#1877C9] text-white text-[13px] font-extrabold px-2 py-0.5 rounded-full animate-pulse">
                                5% OFF
                              </span>
                            </div>
                          </div>

                          {/* Bank Icon */}
                          <span className="w-8 h-6 rounded-md bg-gradient-to-br from-[#1877C9] to-[#0F5FA8] flex items-center justify-center shadow-xs text-white">
                            <Banknote className="w-4 h-4" />
                          </span>
                        </label>

                        {paymentMethod === 'bank_deposit' && (
                          <div className="bg-[#f9fafb] p-4 text-[13px] text-[#374151] border-t border-[#e5e7eb] space-y-2 animate-in fade-in duration-200">
                            <p className="font-semibold text-[#1877C9]">
                              🎉 You save {formatCurrency(bankTransferDiscount)} (5% instant discount)!
                            </p>
                            <p className="text-[#4b5563]">
                              Place your order and we will contact you on your phone number with our bank account details. Your order is dispatched once your payment is confirmed.
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* ── 2. BILLING ADDRESS ACCORDION CONTAINER ── */}
                  <div className="bg-white rounded-2xl border border-[#dcecf5] shadow-sm p-5 sm:p-7">
                    <div className="mb-4">
                      <h2 className="text-xl font-bold text-[#1f2937]">Billing address</h2>
                    </div>

                    <div className="rounded-xl border border-[#d1d5db] overflow-hidden divide-y divide-[#e5e7eb]">
                      {/* Option 1: Same as shipping address */}
                      <label
                        onClick={() => setBillingType('same')}
                        className={`flex items-center gap-3 p-4 cursor-pointer transition-colors ${
                          billingType === 'same' ? 'bg-[#f0f9ff]/40' : 'hover:bg-gray-50'
                        }`}
                      >
                        <input
                          type="radio"
                          name="billingType"
                          checked={billingType === 'same'}
                          onChange={() => setBillingType('same')}
                          className="w-4 h-4 text-[#1877C9] accent-[#1877C9] cursor-pointer"
                        />
                        <span className="text-sm font-semibold text-[#111827]">
                          Same as shipping address
                        </span>
                      </label>

                      {/* Option 2: Use a different billing address */}
                      <div>
                        <label
                          onClick={() => setBillingType('different')}
                          className={`flex items-center gap-3 p-4 cursor-pointer transition-colors ${
                            billingType === 'different' ? 'bg-[#f0f9ff]/40' : 'hover:bg-gray-50'
                          }`}
                        >
                          <input
                            type="radio"
                            name="billingType"
                            checked={billingType === 'different'}
                            onChange={() => setBillingType('different')}
                            className="w-4 h-4 text-[#1877C9] accent-[#1877C9] cursor-pointer"
                          />
                          <span className="text-sm font-semibold text-[#111827]">
                            Use a different billing address
                          </span>
                        </label>

                        {/* Expanded Different Billing Address Form */}
                        {billingType === 'different' && (
                          <div className="bg-[#f9fafb] p-5 border-t border-[#e5e7eb] space-y-4 animate-in fade-in duration-200">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              {/* Billing Full Name */}
                              <div className="sm:col-span-2">
                                <label className="block text-[13px] font-bold text-[#444444] mb-1">
                                  Full Name <span className="text-[#e95144]">*</span>
                                </label>
                                <input
                                  type="text"
                                  name="fullName" maxLength={80} autoComplete="name"
                                  value={billingForm.fullName}
                                  onChange={handleBillingInputChange}
                                  placeholder="e.g. Muhammad Ahmed"
                                  className={`w-full rounded-xl border-2 px-4 py-2.5 text-sm text-[#232323] outline-none transition-all bg-white ${
                                    billingErrors.fullName
                                      ? 'border-[#e95144] bg-[#fff5f5]'
                                      : 'border-[#e5e7eb] focus:border-[#1877C9]'
                                  }`}
                                />
                                {billingErrors.fullName && (
                                  <p className="text-[13px] font-semibold text-[#e95144] mt-1">{billingErrors.fullName}</p>
                                )}
                              </div>

                              {/* Billing City */}
                              <div>
                                <label className="block text-[13px] font-bold text-[#444444] mb-1">
                                  City <span className="text-[#e95144]">*</span>
                                </label>
                                <select
                                  name="city" autoComplete="address-level2"
                                  value={billingForm.city}
                                  onChange={handleBillingInputChange}
                                  className={`w-full rounded-xl border-2 px-4 py-2.5 text-sm text-[#232323] outline-none transition-all bg-white cursor-pointer ${
                                    billingErrors.city
                                      ? 'border-[#e95144] bg-[#fff5f5]'
                                      : 'border-[#e5e7eb] focus:border-[#1877C9]'
                                  }`}
                                >
                                  <option value="">Select City</option>
                                  {cityOptions.map((city) => (
                                    <option key={city} value={city}>{city}</option>
                                  ))}
                                </select>
                                {billingErrors.city && (
                                  <p className="text-[13px] font-semibold text-[#e95144] mt-1">{billingErrors.city}</p>
                                )}
                              </div>

                              {/* Billing Postal Code */}
                              <div>
                                <label className="block text-[13px] font-bold text-[#444444] mb-1">
                                  Postal Code <span className="text-[12px] text-[#888888] font-normal lowercase">(optional)</span>
                                </label>
                                <input
                                  type="text"
                                  name="postalCode" maxLength={10} autoComplete="postal-code" inputMode="numeric"
                                  value={billingForm.postalCode}
                                  onChange={handleBillingInputChange}
                                  placeholder="e.g. 54000"
                                  className="w-full rounded-xl border-2 border-[#e5e7eb] px-4 py-2.5 text-sm text-[#232323] outline-none transition-all bg-white focus:border-[#1877C9]"
                                />
                              </div>

                              {/* Billing Address */}
                              <div className="sm:col-span-2">
                                <label className="block text-[13px] font-bold text-[#444444] mb-1">
                                  Billing Street Address <span className="text-[#e95144]">*</span>
                                </label>
                                <input
                                  type="text"
                                  name="address" maxLength={300} autoComplete="street-address"
                                  value={billingForm.address}
                                  onChange={handleBillingInputChange}
                                  placeholder="House / Apartment number, Street name, Sector / Block"
                                  className={`w-full rounded-xl border-2 px-4 py-2.5 text-sm text-[#232323] outline-none transition-all bg-white ${
                                    billingErrors.address
                                      ? 'border-[#e95144] bg-[#fff5f5]'
                                      : 'border-[#e5e7eb] focus:border-[#1877C9]'
                                  }`}
                                />
                                {billingErrors.address && (
                                  <p className="text-[13px] font-semibold text-[#e95144] mt-1">{billingErrors.address}</p>
                                )}
                              </div>

                              {/* Billing Phone */}
                              <div className="sm:col-span-2">
                                <label className="block text-[13px] font-bold text-[#444444] mb-1">
                                  Phone Number <span className="text-[12px] text-[#888888] font-normal lowercase">(optional)</span>
                                </label>
                                <input
                                  type="tel"
                                  name="phone" maxLength={20} autoComplete="tel" inputMode="tel"
                                  value={billingForm.phone}
                                  onChange={handleBillingInputChange}
                                  placeholder="03XX-XXXXXXX"
                                  className="w-full rounded-xl border-2 border-[#e5e7eb] px-4 py-2.5 text-sm text-[#232323] outline-none transition-all bg-white focus:border-[#1877C9]"
                                />
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Blue Buttons Row */}
                  <div className="pt-2 flex flex-col-reverse sm:flex-row gap-3">
                    <button
                      type="button"
                      onClick={goToPreviousStep}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#d5eaf5] bg-white hover:border-[#1877C9] hover:bg-[#f0f9ff] text-[#475569] hover:text-[#1877C9] py-3.5 px-6 text-[13px] font-bold transition-all duration-200 cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Back to Delivery
                    </button>
                    <button
                      type="button"
                      onClick={goToNextStep}
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#F6B900] hover:bg-[#E5A900] active:bg-[#CC9700] text-[#172033] py-3.5 px-6 text-[13px] sm:text-sm font-bold shadow-lg shadow-[#F6B900]/25 hover:shadow-xl hover:shadow-[#F6B900]/35 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
                    >
                      Review Order
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: REVIEW & PLACE ORDER */}
              {currentStep === 'review' && (
                <section className="space-y-5">
                  {/* Shipping Review Tile */}
                  <div className="bg-white rounded-2xl border border-[#dcecf5] shadow-sm overflow-hidden">
                    <div className="flex items-center justify-between px-5 py-3.5 bg-[#f8fbfe] border-b border-[#e8eff5]">
                      <h3 className="text-[13px] font-extrabold text-[#232323] flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-[#1877C9]" /> Shipping Address
                      </h3>
                      <button
                        type="button"
                        onClick={() => setCurrentStep('shipping')}
                        className="text-[13px] font-bold text-[#1877C9] hover:underline cursor-pointer "
                      >
                        Edit
                      </button>
                    </div>
                    <div className="p-5 text-[13px] sm:text-sm text-[#555555] space-y-1 leading-relaxed">
                      <p className="font-bold text-[#232323]">{formData.fullName}</p>
                      <p>{formData.address}</p>
                      <p>{formData.city}{formData.postalCode ? `, ${formData.postalCode}` : ''}</p>
                      <p className="text-[#1877C9] font-semibold">{formData.phone}</p>
                      {formData.email && <p className="text-[13px] text-[#888888]">{formData.email}</p>}
                    </div>
                  </div>

                  {/* Payment & Billing Review Tile */}
                  <div className="bg-white rounded-2xl border border-[#dcecf5] shadow-sm overflow-hidden">
                    <div className="flex items-center justify-between px-5 py-3.5 bg-[#f8fbfe] border-b border-[#e8eff5]">
                      <h3 className="text-[13px] font-extrabold text-[#232323] flex items-center gap-2">
                        <CreditCard className="w-4 h-4 text-[#1877C9]" /> Payment & Billing Details
                      </h3>
                      <button
                        type="button"
                        onClick={() => setCurrentStep('payment')}
                        className="text-[13px] font-bold text-[#1877C9] hover:underline cursor-pointer "
                      >
                        Change
                      </button>
                    </div>
                    <div className="p-5 space-y-3">
                      <div className="flex items-center justify-between flex-wrap gap-4">
                        <div>
                          <p className="text-[13px] text-[#888888]">Payment Method</p>
                          <p className="text-sm font-bold text-[#232323]">{paymentLabels[paymentMethod]}</p>
                        </div>
                        <span className="text-[13px] font-semibold bg-[#e0f6fc] text-[#1877C9] px-3 py-1 rounded-full border border-[#b8e8f8]">
                          {deliverySpeed === 'express' ? 'Express Priority Dispatch' : 'Standard 2-4 Days'}
                        </span>
                      </div>

                      <div className="pt-2 border-t border-[#f0f4f8] text-[13px] text-[#555555]">
                        <p className="text-[13px] font-bold text-[#888888] ">Billing Address</p>
                        <p className="mt-0.5">
                          {billingType === 'same'
                            ? 'Same as shipping address'
                            : `${billingForm.fullName}, ${billingForm.address}, ${billingForm.city}${billingForm.postalCode ? ` (${billingForm.postalCode})` : ''}`}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Items in Order */}
                  <div className="bg-white rounded-2xl border border-[#dcecf5] shadow-sm overflow-hidden">
                    <div className="px-5 py-3.5 bg-[#f8fbfe] border-b border-[#e8eff5]">
                      <h3 className="text-[13px] font-extrabold text-[#232323] flex items-center gap-2">
                        <ShoppingBag className="w-4 h-4 text-[#1877C9]" /> Ordered Products ({totalQuantity})
                      </h3>
                    </div>
                    <div className="divide-y divide-[#f0f4f8]">
                      {cartItems.map((item, index) => {
                        const itemUnitPrice = item.product.price + (item.giftOptions?.giftPrice || 0);
                        return (
                          <div key={`${item.product.id}-${index}`} className="p-4 flex items-center gap-3.5">
                            <div className="relative w-14 h-14 bg-[#fafafa] border border-[#e8eff5] rounded-xl overflow-hidden shrink-0">
                              <Image
                                src={item.product.image.src}
                                alt={item.product.name}
                                fill
                                sizes="56px"
                                className="object-contain p-1.5"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-[13px] sm:text-sm font-bold text-[#232323] line-clamp-1">{item.product.name}</p>
                              <p className="text-[13px] text-[#888888] mt-0.5">Quantity: {item.quantity}</p>
                              {item.giftOptions && (item.giftOptions.giftWrap || item.giftOptions.giftCard) && (
                                <div className="flex gap-1.5 mt-1">
                                  {item.giftOptions.giftWrap && (
                                    <span className="text-[13px] bg-[#fff0f3] text-[#f43f5e] px-2 py-0.5 rounded font-bold">
                                      🎁 Gift Wrapped
                                    </span>
                                  )}
                                  {item.giftOptions.giftCard && (
                                    <span className="text-[13px] bg-[#e0f2fe] text-[#0284c7] px-2 py-0.5 rounded font-bold">
                                      💌 Greeting Card
                                    </span>
                                  )}
                                </div>
                              )}
                            </div>
                            <span className="text-[13px] sm:text-sm font-extrabold text-[#232323] shrink-0">
                              {formatCurrency(itemUnitPrice * item.quantity)}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {submitError && (
                    <div role="alert" className="rounded-xl border border-[#F5B5B8] bg-[#FFF1F2] px-4 py-3 text-[14px] font-semibold text-[#B4232A]">
                      {submitError}
                    </div>
                  )}

                  {/* Final Place Order Buttons */}
                  <div className="flex flex-col-reverse sm:flex-row gap-3 pt-2">
                    <button
                      type="button"
                      onClick={goToPreviousStep}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#d5eaf5] bg-white hover:border-[#1877C9] hover:bg-[#f0f9ff] text-[#475569] hover:text-[#1877C9] py-4 px-6 text-[13px] font-bold transition-all duration-200 cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Back to Payment
                    </button>
                    <button
                      type="button"
                      onClick={handlePlaceOrder}
                      disabled={isProcessing}
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#F6B900] hover:bg-[#E5A900] active:bg-[#CC9700] text-[#172033] disabled:bg-[#EAEDEF] disabled:text-[#A8B0BC] py-4 px-8 text-sm sm:text-base font-extrabold shadow-lg shadow-[#F6B900]/30 hover:shadow-xl hover:shadow-[#F6B900]/40 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer disabled:cursor-not-allowed"
                    >
                      {isProcessing ? (
                        <>
                          <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Processing Order...
                        </>
                      ) : (
                        <>
                          <Lock className="w-4 h-4" />
                          Place Order — {formatCurrency(grandTotal)}
                        </>
                      )}
                    </button>
                  </div>
                </section>
              )}
            </div>

            {/* ── RIGHT COLUMN: STICKY ORDER SUMMARY ── */}
            <div className="lg:col-span-5 xl:col-span-4">
              <div className="bg-white rounded-2xl border border-[#dcecf5] shadow-sm sticky top-24 overflow-hidden">
                {/* Header */}
                <div className="bg-[#102B57] px-5 py-4 text-white flex items-center justify-between">
                  <h3 className="text-white font-extrabold text-sm flex items-center gap-2">
                    <ShoppingBag className="w-4 h-4" /> Order Summary
                  </h3>
                  <span className="bg-white/20 text-white text-[12px] font-extrabold px-2.5 py-0.5 rounded-full">
                    {totalQuantity} {totalQuantity === 1 ? 'item' : 'items'}
                  </span>
                </div>

                {/* Free Shipping Progress Indicator */}
                <div className="p-4 bg-[#f0faff] border-b border-[#e2eff7]">
                  {amountToFreeShipping > 0 ? (
                    <div className="text-center space-y-1.5">
                      <p className="text-[13px] text-[#555555]">
                        Add <strong className="text-[#1877C9]">{formatCurrency(amountToFreeShipping)}</strong> more for <strong className="text-[#232323] ">FREE Shipping!</strong>
                      </p>
                      <div className="w-full bg-[#dbeaf4] h-2 rounded-full overflow-hidden">
                        <div
                          className="bg-[#F6B900] h-full rounded-full transition-all duration-500"
                          style={{ width: `${freeShippingProgress}%` }}
                        />
                      </div>
                    </div>
                  ) : (
                    <p className="text-[13px] text-center font-bold text-[#1877C9] flex items-center justify-center gap-1.5">
                      <Sparkles className="w-4 h-4" /> You qualified for FREE Delivery!
                    </p>
                  )}
                </div>

                {/* Compact Product Previews */}
                <div className="p-4 space-y-3 max-h-[220px] overflow-y-auto divide-y divide-[#f4f7f9]">
                  {cartItems.map((item, index) => {
                    const itemUnitPrice = item.product.price + (item.giftOptions?.giftPrice || 0);
                    return (
                      <div key={`${item.product.id}-${index}`} className="flex items-center gap-3 pt-2.5 first:pt-0">
                        <div className="relative w-12 h-12 bg-[#f8fbff] border border-[#e8eff5] rounded-lg overflow-hidden shrink-0">
                          <Image
                            src={item.product.image.src}
                            alt={item.product.name}
                            fill
                            sizes="48px"
                            className="object-contain p-1"
                          />
                          <span className="absolute -top-1 -right-1 bg-gradient-to-r from-[#1877C9] to-[#0F5FA8] text-white text-[12px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow">
                            {item.quantity}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[13px] font-semibold text-[#232323] line-clamp-1">{item.product.name}</p>
                          <p className="text-[12px] text-[#888888] mt-0.5">Qty: {item.quantity}</p>
                        </div>
                        <span className="text-[13px] font-bold text-[#232323] shrink-0">
                          {formatCurrency(itemUnitPrice * item.quantity)}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Price Breakdown */}
                <div className="p-4 border-t border-[#e8eff5] space-y-2.5 bg-[#fafcfe] text-[13px]">
                  <div className="flex justify-between text-[#666666]">
                    <span>Cart Subtotal</span>
                    <span className="font-bold text-[#232323]">{formatCurrency(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#666666]">
                    <span>Shipping Fee</span>
                    <span className={`font-bold ${shippingCost === 0 ? 'text-[#1877C9]' : 'text-[#232323]'}`}>
                      {shippingCost === 0 ? 'FREE' : formatCurrency(shippingCost)}
                    </span>
                  </div>
                  {bankTransferDiscount > 0 && (
                    <div className="flex justify-between bg-[#e0f6fc] text-[#1877C9] rounded-lg px-3 py-2 font-bold -mx-1 border border-[#b8e8f8]">
                      <span className="flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5" /> Bank Deposit (5% OFF)
                      </span>
                      <span>- {formatCurrency(bankTransferDiscount)}</span>
                    </div>
                  )}
                </div>

                {/* Grand Total Bar */}
                <div className="p-4 sm:p-5 border-t-2 border-[#dcecf5] bg-gradient-to-r from-[#f8fbff] to-[#f0f9ff]">
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="text-[13px] font-extrabold text-[#232323] block">Total Payable</span>
                      <span className="text-[12px] text-[#888888]">Taxes & delivery included</span>
                    </div>
                    <div className="text-right">
                      {bankTransferDiscount > 0 && (
                        <span className="text-[13px] text-[#999999] line-through block leading-none mb-1">
                          {formatCurrency(subtotal + shippingCost)}
                        </span>
                      )}
                      <span className="font-black text-xl sm:text-2xl text-[#1877C9] leading-none">
                        {formatCurrency(grandTotal)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Trust & Guarantee Badges */}
                <div className="p-4 border-t border-[#e8eff5] bg-[#fafcfe] space-y-3">
                  <div className="grid grid-cols-2 gap-2 text-[12px] text-[#666666]">
                    <div className="flex items-center gap-1.5 font-medium">
                      <Lock className="w-3.5 h-3.5 text-[#1877C9]" /> Secure checkout
                    </div>
                    <div className="flex items-center gap-1.5 font-medium">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#1877C9]" /> 100% Genuine Toys
                    </div>
                    <div className="flex items-center gap-1.5 font-medium">
                      <Truck className="w-3.5 h-3.5 text-[#1877C9]" /> Doorstep delivery
                    </div>
                    <div className="flex items-center gap-1.5 font-medium">
                      <Banknote className="w-3.5 h-3.5 text-[#1877C9]" /> Cash on Delivery
                    </div>
                  </div>

                  {/* Accepted payment methods (only what is really available) */}
                  <div className="flex items-center justify-center gap-2 pt-3 border-t border-[#e8eff5]">
                    <div className="px-2.5 py-1 rounded bg-[#E4F8EE] text-[#168A52] text-[13px] font-bold">Cash on Delivery</div>
                    <div className="px-2.5 py-1 rounded bg-[#E4F5FF] text-[#1877C9] text-[13px] font-bold flex items-center gap-1">
                      <Banknote className="w-3.5 h-3.5" /> Bank deposit
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
