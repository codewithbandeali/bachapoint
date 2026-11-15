'use client';

import React, { useState } from 'react';
import { Mail, MessageCircle, PackageSearch } from 'lucide-react';
import { CONTACT_EMAIL, SITE_NAME, WHATSAPP_NUMBER } from '@/lib/site';
import { PK_MOBILE_RE, normalisePkPhone } from '@/lib/locations';

const ORDER_RE = /^EK-\d{4}-[A-Z0-9]{8}$/;

/**
 * There is no order database to query from the browser, so we never display a made-up status.
 * Instead the customer's order number + phone are sent to the store's real support channel,
 * which replies with the current status.
 */
export default function TrackOrderForm() {
  const [orderNo, setOrderNo] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<{ orderNo?: string; phone?: string }>({});

  const hasWhatsApp = Boolean(WHATSAPP_NUMBER);
  const hasEmail = Boolean(CONTACT_EMAIL);

  const submit = (channel: 'whatsapp' | 'email') => (e: React.FormEvent) => {
    e.preventDefault();
    const id = orderNo.trim().toUpperCase();
    const mobile = normalisePkPhone(phone);
    const next: typeof errors = {};
    if (!ORDER_RE.test(id)) next.orderNo = 'Enter your order number exactly as shown, e.g. EK-2026-AB12CD34.';
    if (!PK_MOBILE_RE.test(mobile)) next.phone = 'Enter the mobile number you ordered with, e.g. 0312 3456789.';
    setErrors(next);
    if (Object.keys(next).length) return;

    const text = `Hi ${SITE_NAME}, please share the status of my order ${id}. My phone number is ${mobile}.`;
    if (channel === 'whatsapp') {
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    } else {
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Order status ${id}`)}&body=${encodeURIComponent(text)}`;
    }
  };

  const inputClass = (bad?: string) =>
    `h-12 w-full rounded-[8px] border bg-white px-4 text-[16px] text-[#172033] placeholder:text-[#687386] focus:border-[#1877C9] ${bad ? 'border-[#E94343]' : 'border-[#DCE1E8]'}`;

  if (!hasWhatsApp && !hasEmail) {
    return (
      <div className="rounded-[16px] border border-[#EAEDEF] bg-white p-8 text-center shadow-[0_2px_6px_rgba(20,30,50,.06)]">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF3C4] text-[#B98200]">
          <PackageSearch className="h-8 w-8" aria-hidden="true" />
        </span>
        <h2 className="mt-4 font-poppins text-[22px] font-bold text-[#172033]">Order tracking is being set up</h2>
        <p className="mx-auto mt-2 max-w-md text-[15px] text-[#515B6B]">
          Our support channels will appear here shortly. Keep your order number (it starts with <strong>EK-</strong>) handy.
        </p>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={submit(hasWhatsApp ? 'whatsapp' : 'email')} className="rounded-[16px] border border-[#EAEDEF] bg-white p-6 shadow-[0_2px_6px_rgba(20,30,50,.06)] md:p-8">
      <div className="space-y-5">
        <div>
          <label htmlFor="track-order-no" className="mb-1.5 block text-[15px] font-bold text-[#172033]">Order number</label>
          <input id="track-order-no" type="text" inputMode="text" autoComplete="off" maxLength={20} value={orderNo} onChange={e => setOrderNo(e.target.value)} placeholder="EK-2026-AB12CD34" aria-invalid={!!errors.orderNo} aria-describedby={errors.orderNo ? 'track-order-err' : undefined} className={inputClass(errors.orderNo)} />
          {errors.orderNo && <p id="track-order-err" role="alert" className="mt-1 text-[14px] font-semibold text-[#D92D36]">{errors.orderNo}</p>}
        </div>

        <div>
          <label htmlFor="track-phone" className="mb-1.5 block text-[15px] font-bold text-[#172033]">Phone number used for the order</label>
          <input id="track-phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={20} value={phone} onChange={e => setPhone(e.target.value)} placeholder="03XX XXXXXXX" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'track-phone-err' : undefined} className={inputClass(errors.phone)} />
          {errors.phone && <p id="track-phone-err" role="alert" className="mt-1 text-[14px] font-semibold text-[#D92D36]">{errors.phone}</p>}
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        {hasWhatsApp && (
          <button type="submit" className="btn-yellow min-h-12 w-full sm:w-auto sm:flex-1">
            <MessageCircle className="h-5 w-5" aria-hidden="true" /> Ask on WhatsApp
          </button>
        )}
        {hasEmail && (
          <button type={hasWhatsApp ? 'button' : 'submit'} onClick={hasWhatsApp ? submit('email') : undefined} className={hasWhatsApp ? 'btn-secondary-extrokids min-h-12 w-full sm:w-auto sm:flex-1' : 'btn-yellow min-h-12 w-full sm:w-auto sm:flex-1'}>
            <Mail className="h-5 w-5" aria-hidden="true" /> Ask by email
          </button>
        )}
      </div>
      <p className="mt-4 text-[14px] text-[#515B6B]">We will reply with the latest status of your order.</p>
    </form>
  );
}
