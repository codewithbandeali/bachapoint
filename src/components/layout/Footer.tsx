'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Instagram, Youtube, CheckCircle2, type LucideIcon } from 'lucide-react';

const PAYMENT_CARDS = [
  { name: 'Visa', src: '/assets/images/payments/visa.svg' },
  { name: 'Mastercard', src: '/assets/images/payments/mastercard.svg' },
  { name: 'American Express', src: '/assets/images/payments/amex.svg' },
] as const;

const SOCIALS: { label: string; href: string; Icon: LucideIcon }[] = [
  { label: 'Facebook', href: 'https://facebook.com', Icon: Facebook },
  { label: 'Instagram', href: 'https://instagram.com', Icon: Instagram },
  { label: 'YouTube', href: 'https://youtube.com', Icon: Youtube },
];

const QUICK_LINKS = [
  { label: 'New arrivals', href: '/collections/new-arrivals' },
  { label: 'Best sellers', href: '/collections/best-sellers' },
  { label: 'Sale', href: '/collections/sale' },
  { label: 'Gifts', href: '/collections/gifts' },
  { label: 'Track order', href: '/track-order' },
  { label: 'About us', href: '/about' },
  { label: 'Contact us', href: '/contact' },
  { label: 'FAQs', href: '/faq' },
];

const SUPPORT_LINKS = [
  { label: 'Shipping & returns', href: '/shipping-returns' },
  { label: 'Privacy policy', href: '/privacy-policy' },
  { label: 'Terms & conditions', href: '/terms' },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    if (!EMAIL_RE.test(email.trim())) {
      setError('Please enter a valid email address.');
      setDone(false);
      return;
    }
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), website: honeypot }),
      });
      if (res.ok) {
        setDone(true);
        setEmail('');
      } else if (res.status === 429) {
        setDone(false);
        setError('Too many attempts. Please try again in a few minutes.');
      } else if (res.status === 503) {
        setDone(false);
        setError('Subscriptions are temporarily unavailable. Please try again later.');
      } else {
        setDone(false);
        setError('Please check your email address and try again.');
      }
    } catch {
      setDone(false);
      setError('Network problem. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit} noValidate className="max-w-[460px]">
      <label htmlFor="footer-newsletter" className="sr-only">Email address</label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id="footer-newsletter"
          type="email"
          value={email}
          onChange={e => { setEmail(e.target.value); if (error) setError(''); }}
          placeholder="Enter your email address"
          aria-invalid={!!error}
          aria-describedby="footer-newsletter-msg"
          className="h-11 w-full sm:flex-1 rounded-full border border-[#DCE1E8] bg-white px-4 text-[15px] text-[#172033] placeholder:text-[#687386]"
        />
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>Leave this field empty<input type="text" name="website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={e => setHoneypot(e.target.value)} /></label>
        </div>
        <button type="submit" disabled={loading} className="btn-yellow h-11 shrink-0 rounded-full">{loading ? 'Subscribing...' : 'Subscribe'}</button>
      </div>
      <p id="footer-newsletter-msg" role="status" aria-live="polite" className="mt-2 min-h-[22px] text-[14px]">
        {error && <span className="font-semibold text-black">{error}</span>}
        {done && (
          <span className="inline-flex items-center gap-1.5 font-semibold text-black">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> Thanks for subscribing!
          </span>
        )}
      </p>
    </form>
  );
}

export default function Footer() {
  return (
    <footer
      id="shopify-section-sections--20854295429293__footer-1"
      className="shopify-section shopify-section-group-footer-group footer footer-1 w-full mt-auto select-none"
    >
      {/* Top Footer Block: light blue (#00a9df), four columns */}
      <div className="bg-[#00a9df] pt-10 pb-10 md:pt-14 md:pb-12 text-black">
        <div className="extrokids-container">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.5fr] lg:gap-12">
            {/* 1. Brand */}
            <div className="lg:pl-4">
              <Link href="/" aria-label="Bacha Pointe home" className="inline-flex rounded-[16px] bg-white p-2.5 shadow-sm transition-transform duration-200 hover:scale-105">
                <Image src="/assets/images/bachapointe-logo-400.png" alt="Bacha Pointe" width={84} height={84} className="h-[76px] w-[76px] object-contain" />
              </Link>
              <p className="mt-4 max-w-[300px] text-[15px] leading-relaxed text-black font-medium">
                Toys, books and craft supplies that help children play, learn and grow.
              </p>
              <div className="mt-5 flex items-center gap-3">
                {SOCIALS.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-black/10 text-black transition-colors duration-150 hover:bg-black hover:text-white"
                  >
                    <Icon className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            {/* 2. Quick links */}
            <nav aria-label="Quick links">
              <h2 className="mb-4 font-poppins text-[18px] font-bold text-black">Quick links</h2>
              <ul className="space-y-1">
                {QUICK_LINKS.map(l => (
                  <li key={l.label}>
                    <Link href={l.href} className="inline-block py-1.5 text-[15px] text-black font-medium transition-colors duration-150 hover:underline">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* 3. Customer support */}
            <nav aria-label="Customer support">
              <h2 className="mb-4 font-poppins text-[18px] font-bold text-black">Customer support</h2>
              <ul className="space-y-1">
                {SUPPORT_LINKS.map(l => (
                  <li key={l.label}>
                    <Link href={l.href} className="inline-block py-1.5 text-[15px] text-black font-medium transition-colors duration-150 hover:underline">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* 4. Newsletter */}
            <div>
              <h2 className="mb-2 font-poppins text-[18px] font-bold text-black">Newsletter sign up</h2>
              <p className="mb-4 text-[15px] leading-relaxed text-black font-medium">
                Sign up for exclusive updates, new arrivals &amp; insider-only discounts.
              </p>
              <NewsletterForm />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="footer__content-bottom border-t border-black/15 bg-[#00a9df] py-5 pb-24 sm:pb-5 sm:pr-24 text-black">
        <div className="extrokids-container">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="copyright__content text-center sm:text-left">
              <p className="text-[14px] text-black">
                © {new Date().getFullYear()} <strong className="text-black font-extrabold">Bacha Pointe</strong>. All rights reserved.
              </p>
            </div>

            {/* Accepted payment methods */}
            <div className="flex flex-col items-center gap-3 sm:items-end">
              <ul className="flex flex-wrap items-center justify-center gap-2 text-[13px] font-bold sm:justify-end">
                <li className="rounded-full bg-black/10 px-3 py-1 text-black">Cash on Delivery</li>
                <li className="rounded-full bg-black/10 px-3 py-1 text-black">Bank deposit</li>
              </ul>
              <ul aria-label="Accepted credit and debit cards" className="flex flex-wrap items-center justify-center gap-2 sm:justify-end">
                {PAYMENT_CARDS.map(card => (
                  <li key={card.name} className="flex h-[34px] w-[54px] items-center justify-center overflow-hidden rounded-[6px] bg-white shadow-sm">
                    {/* Plain <img>: static SVG logos, hosted on this domain (the CSP only allows same-origin images) */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={card.src} alt={card.name} width={54} height={34} loading="lazy" decoding="async" className="h-full w-full object-contain" />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
