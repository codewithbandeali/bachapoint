'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';

export interface GiftOptions {
  giftWrap: boolean;
  giftCard: boolean;
  giftCardNote: string;
}

interface GiftReadyWidgetProps {
  giftOptions: GiftOptions;
  onChange: (options: GiftOptions) => void;
}

export const GIFT_WRAP_PRICE = 250;
export const GIFT_CARD_PRICE = 200;

interface AlertPopupState {
  isOpen: boolean;
  title: string;
  price: string;
  message: string;
  iconSrc: string;
}

export default function GiftReadyWidget({ giftOptions, onChange }: GiftReadyWidgetProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [alertPopup, setAlertPopup] = useState<AlertPopupState>({
    isOpen: false,
    title: '',
    price: '',
    message: '',
    iconSrc: '',
  });

  // Auto-dismiss alert popup after 5 seconds
  useEffect(() => {
    if (alertPopup.isOpen) {
      const timer = setTimeout(() => {
        setAlertPopup(prev => ({ ...prev, isOpen: false }));
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [alertPopup.isOpen]);

  const toggleGiftWrap = () => {
    const nextState = !giftOptions.giftWrap;
    onChange({
      ...giftOptions,
      giftWrap: nextState,
    });

    if (nextState) {
      setAlertPopup({
        isOpen: true,
        title: 'Gift Wrap Added! 🎁',
        price: 'Rs. 250/-',
        message: 'Your product will be beautifully wrapped in premium gift packing with satin ribbons.',
        iconSrc: '/assets/images/gifts/gift_wrap.jpg',
      });
    }
  };

  const toggleGiftCard = () => {
    const nextState = !giftOptions.giftCard;
    onChange({
      ...giftOptions,
      giftCard: nextState,
    });

    if (nextState) {
      setAlertPopup({
        isOpen: true,
        title: 'Gift Card Added! 💌',
        price: 'Rs. 200/-',
        message: 'A personalized greeting card has been added! You can write your custom message in the note box below.',
        iconSrc: '/assets/images/gifts/gift_card.jpg',
      });
    }
  };

  const handleNoteChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    onChange({
      ...giftOptions,
      giftCardNote: e.target.value,
    });
  };

  const totalAddonPrice =
    (giftOptions.giftWrap ? GIFT_WRAP_PRICE : 0) + (giftOptions.giftCard ? GIFT_CARD_PRICE : 0);

  return (
    <>
      {/* ============================================================ */}
      {/* 1. Modal Alert Popup when user chooses Gift Wrap or Gift Card */}
      {/* ============================================================ */}
      {alertPopup.isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-xs animate-in fade-in duration-200"
          onClick={() => setAlertPopup(prev => ({ ...prev, isOpen: false }))}
        >
          <div
            onClick={e => e.stopPropagation()}
            className="relative w-full max-w-[340px] sm:max-w-[360px] bg-white rounded-2xl shadow-2xl border border-[#e2e8f0] p-5 sm:p-6 text-center animate-in zoom-in-95 duration-200 font-poppins"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setAlertPopup(prev => ({ ...prev, isOpen: false }))}
              className="absolute top-3 right-3 text-[#94a3b8] hover:text-[#1e293b] p-1.5 rounded-full hover:bg-[#f1f5f9] transition-colors cursor-pointer"
              aria-label="Close popup"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Icon */}
            <div className="w-16 h-16 sm:w-18 sm:h-18 mx-auto mb-3 rounded-2xl bg-[#e0f7fa] flex items-center justify-center p-2 shadow-inner border border-[#b2ebf2]/60">
              <Image
                src={alertPopup.iconSrc}
                alt={alertPopup.title}
                width={56}
                height={56}
                className="object-contain"
              />
            </div>

            {/* Price Badge */}
            <div className="inline-block px-3 py-1 bg-[#e0f6fc] text-[#00a9df] font-extrabold text-xs rounded-full mb-2 border border-[#b8e8f8]">
              {alertPopup.price}
            </div>

            {/* Title & Message */}
            <h4 className="text-base sm:text-lg font-bold text-[#0f172a] mb-1.5">
              {alertPopup.title}
            </h4>
            <p className="text-xs text-[#64748b] leading-relaxed mb-5">
              {alertPopup.message}
            </p>

            {/* Continue Button */}
            <button
              type="button"
              onClick={() => setAlertPopup(prev => ({ ...prev, isOpen: false }))}
              className="w-full bg-[#00a9df] hover:bg-[#008ec0] text-white font-bold text-xs uppercase tracking-wider py-2.5 px-4 rounded-xl shadow-md transition-all cursor-pointer hover:scale-[1.02]"
            >
              Got It, Continue
            </button>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* 2. Main Gift Ready Box on Product Page                       */}
      {/* ============================================================ */}
      <div className="w-full my-4 border-[1.5px] border-dashed border-[#00a9df] rounded-2xl p-3.5 sm:p-4 bg-[#fbfefe] shadow-xs transition-all select-none font-poppins">
        {/* Header Section */}
        <div className="flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-3 min-w-0">
            {/* Header Icon */}
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#e0f6fc] flex items-center justify-center p-1 shrink-0 shadow-2xs border border-[#b8e8f8]/60">
              <Image
                src="/assets/images/gifts/gift_header.jpg"
                alt="Gift Ready"
                width={36}
                height={36}
                className="object-contain rounded-lg"
              />
            </div>

            {/* Heading & Subheading */}
            <div className="min-w-0">
              <h3 className="text-[15px] sm:text-base font-bold text-[#1e293b] leading-tight">
                Make It Gift Ready
              </h3>
              <p className="text-xs sm:text-xs text-[#64748b] leading-tight mt-0.5 line-clamp-1 sm:line-clamp-none">
                Surprise them with beautiful wrapping and a handwritten Note.
              </p>
            </div>
          </div>

          {/* Right Badges & Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="bg-[#e0f6fc] text-[#00a9df] font-bold text-xs sm:text-xs px-2.5 sm:px-3 py-0.5 rounded-full border border-[#b8e8f8]/60 uppercase tracking-wide">
              Popular
            </span>
            <button
              type="button"
              onClick={() => setIsExpanded(!isExpanded)}
              aria-label={isExpanded ? 'Collapse gift options' : 'Expand gift options'}
              className="w-7 h-7 sm:w-7.5 sm:h-7.5 rounded-full bg-white border border-[#e2e8f0] shadow-2xs flex items-center justify-center text-[#475569] hover:bg-[#f8fafc] hover:border-[#cbd5e1] transition-all cursor-pointer"
            >
              <svg
                className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? 'rotate-0' : 'rotate-180'}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 15l7-7 7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Expandable Gift Options Body */}
        {isExpanded && (
          <div className="mt-3.5 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Card 1: Gift Wrap */}
              <div
                onClick={toggleGiftWrap}
                className={`relative rounded-2xl p-3 flex items-center justify-between gap-2.5 cursor-pointer transition-all duration-200 border ${
                  giftOptions.giftWrap
                    ? 'bg-[#fff0f3] border-[#f43f5e] shadow-xs ring-1 ring-[#f43f5e]'
                    : 'bg-[#fff5f6] border-[#fecdd3] hover:border-[#fb7185] hover:bg-[#fff0f3]'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  {/* Gift Wrap Illustration */}
                  <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-xl bg-white/60 p-0.5 shrink-0 flex items-center justify-center shadow-2xs overflow-hidden">
                    <Image
                      src="/assets/images/gifts/gift_wrap.jpg"
                      alt="Gift Wrap"
                      width={52}
                      height={52}
                      className="object-contain"
                    />
                  </div>

                  {/* Details */}
                  <div className="min-w-0">
                    <h4 className="font-bold text-[13px] sm:text-sm text-[#1e293b] leading-tight">
                      Gift Wrap
                    </h4>
                    <p className="text-xs sm:text-xs text-[#64748b] leading-tight mt-0.5">
                      Beautiful wrapping to make them smile
                    </p>
                    <div className="font-bold text-[13px] sm:text-sm text-[#00a9df] mt-1">
                      Rs. 250/-
                    </div>
                  </div>
                </div>

                {/* Radio/Checkbox Indicator */}
                <div
                  className={`w-5 h-5 rounded-full border-2 transition-all flex items-center justify-center shrink-0 ${
                    giftOptions.giftWrap
                      ? 'bg-[#00a9df] border-[#00a9df] text-white shadow-xs'
                      : 'bg-white border-[#38bdf8]'
                  }`}
                >
                  {giftOptions.giftWrap && (
                    <svg className="w-3 h-3 fill-current" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}
                </div>
              </div>

              {/* Card 2: Gift Card */}
              <div
                onClick={toggleGiftCard}
                className={`relative rounded-2xl p-3 flex items-center justify-between gap-2.5 cursor-pointer transition-all duration-200 border ${
                  giftOptions.giftCard
                    ? 'bg-[#e0f6fc] border-[#00a9df] shadow-xs ring-1 ring-[#00a9df]'
                    : 'bg-[#f0f9ff] border-[#bae6fd] hover:border-[#38bdf8] hover:bg-[#e0f6fc]'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  {/* Gift Card Illustration */}
                  <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-xl bg-white/60 p-0.5 shrink-0 flex items-center justify-center shadow-2xs overflow-hidden">
                    <Image
                      src="/assets/images/gifts/gift_card.jpg"
                      alt="Gift Card"
                      width={52}
                      height={52}
                      className="object-contain"
                    />
                  </div>

                  {/* Details */}
                  <div className="min-w-0">
                    <h4 className="font-bold text-[13px] sm:text-sm text-[#1e293b] leading-tight">
                      Gift Card
                    </h4>
                    <p className="text-xs sm:text-xs text-[#64748b] leading-tight mt-0.5">
                      Handwritten card with your message
                    </p>
                    <div className="font-bold text-[13px] sm:text-sm text-[#00a9df] mt-1">
                      Rs. 200/-
                    </div>
                  </div>
                </div>

                {/* Radio/Checkbox Indicator */}
                <div
                  className={`w-5 h-5 rounded-full border-2 transition-all flex items-center justify-center shrink-0 ${
                    giftOptions.giftCard
                      ? 'bg-[#00a9df] border-[#00a9df] text-white shadow-xs'
                      : 'bg-white border-[#38bdf8]'
                  }`}
                >
                  {giftOptions.giftCard && (
                    <svg className="w-3 h-3 fill-current" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}
                </div>
              </div>
            </div>

            {/* Optional Handwritten Note Field */}
            {giftOptions.giftCard && (
              <div className="bg-[#f0f9ff] border border-[#bae6fd] rounded-xl p-3 animate-in fade-in duration-200">
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold text-[#0284c7] flex items-center gap-1.5">
                    <span>✍️</span> Handwritten Note Message:
                  </label>
                  <span className="text-xs text-[#64748b]">
                    {giftOptions.giftCardNote.length}/120
                  </span>
                </div>
                <input
                  type="text"
                  maxLength={120}
                  value={giftOptions.giftCardNote}
                  onChange={handleNoteChange}
                  placeholder="e.g. Happy 5th Birthday Ayan! Lots of love from Chachu & Chachi ❤️"
                  className="w-full text-xs px-3 py-2 bg-white rounded-lg border border-[#7dd3fc] focus:border-[#00a9df] focus:ring-1 focus:ring-[#00a9df] outline-none text-[#1e293b] placeholder:text-[#94a3b8] transition-all font-poppins"
                />
              </div>
            )}

            {/* Selected Add-on summary pill */}
            {totalAddonPrice > 0 && (
              <div className="flex items-center justify-between text-xs bg-[#e0f6fc] border border-[#b8e8f8] text-[#008ec0] px-3 py-1.5 rounded-lg">
                <span className="flex items-center gap-1.5 font-medium">
                  <span>🎁</span>
                  {giftOptions.giftWrap && giftOptions.giftCard
                    ? 'Gift Wrap & Handwritten Card Added'
                    : giftOptions.giftWrap
                    ? 'Gift Wrap Added'
                    : 'Handwritten Gift Card Added'}
                </span>
                <span className="font-extrabold">+Rs. {totalAddonPrice}/-</span>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}
