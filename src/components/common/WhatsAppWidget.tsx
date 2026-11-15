'use client';

import React, { useState, useEffect, useRef } from 'react';
import { SITE_NAME, WHATSAPP_NUMBER } from '@/lib/site';

interface WhatsAppWidgetProps {
  /** International format without "+" (digits only). Defaults to NEXT_PUBLIC_WHATSAPP_NUMBER. */
  phoneNumber?: string;
  defaultMessage?: string;
  storeName?: string;
}

const MAX_MESSAGE_LENGTH = 500;

export default function WhatsAppWidget({
  phoneNumber = WHATSAPP_NUMBER,
  defaultMessage = `Hi ${SITE_NAME}, I want to inquire about toys and products on your website.`,
  storeName = SITE_NAME,
}: WhatsAppWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [userMessage, setUserMessage] = useState('');
  const [hasPrompted, setHasPrompted] = useState(false);
  const widgetRef = useRef<HTMLDivElement>(null);

  // Close popup if clicked outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (widgetRef.current && !widgetRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  // Subtle delayed attention notification bubble for first-time visitors
  useEffect(() => {
    const timer = setTimeout(() => {
      setHasPrompted(true);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  const handleSendMessage = (customText?: string) => {
    if (!/^\d{10,15}$/.test(phoneNumber)) return;
    // eslint-disable-next-line no-control-regex
    const textToSend = (customText || userMessage || defaultMessage).replace(/[\u0000-\u001F\u007F]/g, ' ').slice(0, MAX_MESSAGE_LENGTH);
    const encodedText = encodeURIComponent(textToSend);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedText}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setUserMessage('');
  };

  if (!/^\d{10,15}$/.test(phoneNumber)) return null;

  return (
    <div ref={widgetRef} className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 select-none">
      {/* 1. Chat Popup Card */}
      {isOpen && (
        <div className="mb-4 w-[310px] sm:w-[350px] bg-white rounded-2xl shadow-2xl border border-[#e6e6e6] overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-200">
          {/* Header */}
          <div className="bg-[#075E54] text-white p-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-[#128C7E] border-2 border-white flex items-center justify-center font-bold text-base shadow">
                  {storeName.slice(0, 2).toUpperCase()}
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-[#25D366] border-2 border-white rounded-full" />
              </div>
              <div>
                <h3 className="font-bold text-sm tracking-wide leading-tight">{storeName} Support</h3>
                <p className="text-xs text-[#b8dfdc] flex items-center gap-1 mt-0.5">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#25D366]" />
                  Chat with us on WhatsApp
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Close WhatsApp chat"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Body Message Area */}
          <div
            className="p-4 space-y-3 bg-[#efeae2] min-h-[170px] max-h-[260px] overflow-y-auto"
            style={{
              backgroundImage: 'radial-gradient(#d4cbbe 1px, transparent 1px)',
              backgroundSize: '16px 16px',
            }}
          >
            {/* Store Agent Incoming Bubble */}
            <div className="bg-white rounded-xl rounded-tl-none p-3 shadow-sm text-[14px] text-[#232323] max-w-[90%] leading-relaxed space-y-1">
              <p className="font-semibold text-[#075E54]">👋 Assalam-o-Alaikum!</p>
              <p>Welcome to <strong>{storeName}</strong>! How can we assist you with toys, orders, or delivery today?</p>
            </div>

            {/* Quick Prompt Suggestions */}
            <div className="space-y-1.5 pt-1">
              <button
                type="button"
                onClick={() => handleSendMessage('Hi! Can you recommend popular educational toys for toddlers?')}
                className="w-full text-left bg-white/90 hover:bg-white hover:border-[#25D366] text-[#232323] text-[13px] px-3 py-2 rounded-lg border border-[#e0e0e0] transition-colors shadow-xs cursor-pointer"
              >
                🧸 Toy Recommendations
              </button>
              <button
                type="button"
                onClick={() => handleSendMessage('Hi! I want to check my order status and delivery updates.')}
                className="w-full text-left bg-white/90 hover:bg-white hover:border-[#25D366] text-[#232323] text-[13px] px-3 py-2 rounded-lg border border-[#e0e0e0] transition-colors shadow-xs cursor-pointer"
              >
                📦 Track My Order
              </button>
              <button
                type="button"
                onClick={() => handleSendMessage('Hi! What are the details for Free Shipping on orders over Rs. 4999?')}
                className="w-full text-left bg-white/90 hover:bg-white hover:border-[#25D366] text-[#232323] text-[13px] px-3 py-2 rounded-lg border border-[#e0e0e0] transition-colors shadow-xs cursor-pointer"
              >
                🚚 Free Shipping (Over Rs. 4999) Inquiry
              </button>
            </div>
          </div>

          {/* Footer Input & Action */}
          <div className="p-3 bg-white border-t border-[#f0f0f0]">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={userMessage}
                onChange={(e) => setUserMessage(e.target.value.slice(0, MAX_MESSAGE_LENGTH))}
                placeholder="Type a message..."
                aria-label="Your message"
                maxLength={MAX_MESSAGE_LENGTH}
                className="flex-1 bg-[#f5f5f5] text-xs px-3 py-2.5 rounded-full border border-[#e0e0e0] outline-none text-[#232323] placeholder:text-[#999999] focus:border-[#25D366]"
              />
              <button
                type="submit"
                className="bg-[#25D366] hover:bg-[#20ba59] text-white p-2.5 rounded-full transition-all duration-200 shadow-md hover:scale-105 shrink-0 flex items-center justify-center cursor-pointer"
                title="Send on WhatsApp"
              >
                <svg className="w-4 h-4 fill-current rotate-90" viewBox="0 0 24 24">
                  <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 2. Floating Action Button Container */}
      <div className="flex items-center justify-end gap-3">
        {/* Subtle Greeting Bubble (when closed) */}
        {!isOpen && hasPrompted && (
          <div
            onClick={() => setIsOpen(true)}
            className="hidden sm:flex items-center gap-2 bg-white text-[#232323] text-xs font-semibold py-2 px-3.5 rounded-full shadow-lg border border-[#e6e6e6] hover:border-[#25D366] transition-all cursor-pointer animate-in fade-in slide-in-from-right-3 duration-300"
          >
            <span>Need help? Chat with us!</span>
            <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
          </div>
        )}

        {/* WhatsApp Main Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label="Open WhatsApp Chat Support"
          className="relative w-14 h-14 sm:w-15 sm:h-15 bg-[#25D366] hover:bg-[#20ba59] text-white rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center group hover:scale-110 cursor-pointer"
        >

          {/* Official Original WhatsApp SVG Icon */}
          <svg
            className="w-8 h-8 sm:w-9 sm:h-9 fill-current relative z-10 drop-shadow-sm transition-transform duration-300 group-hover:scale-105"
            viewBox="0 0 448 512"
          >
            <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3 18.6-68.1-4.3-7.1c-18.5-30.9-28.2-66.8-28.2-103.5 0-111.9 91.1-203.1 203.3-203.1 54.3 0 105.3 21.2 143.7 59.6s59.6 89.4 59.6 143.7c0 111.9-91.1 203.1-203.2 203.1zm113.1-147.6c-6.1-3.1-36.3-17.9-41.9-19.9-5.6-2-9.7-3.1-13.8 3.1-4.1 6.2-15.8 19.9-19.3 23.9-3.5 4-7.1 4.5-13.1 1.5-6.1-3.1-25.7-9.5-49-30.2-18.1-16.1-30.3-36-33.9-41.7-3.6-5.7-4-8.8 2.5-15.1 2.6-2.5 5.7-6.5 8.6-9.7 2.9-3.2 3.8-5.5 5.7-9.2 1.9-3.7 1-6.9-.5-9.7-1.5-2.8-13.8-33.2-18.9-45.5-4.9-12-9.9-10.4-13.8-10.6-3.6-.2-7.7-.2-11.8-.2-4.1 0-10.7 1.5-16.3 7.6-5.6 6.1-21.4 20.9-21.4 50.9 0 30 21.9 59.1 25 63.2 3.1 4.1 43.2 66 104.7 92.5 14.7 6.3 26.2 10 35.2 12.8 14.8 4.7 28.3 4.1 38.9 2.5 11.9-1.8 36.3-14.8 41.4-29.1 5.1-14.4 5.1-26.7 3.6-29.1-1.5-2.4-5.6-3.9-11.7-7z" />
          </svg>
        </button>
      </div>
    </div>
  );
}
