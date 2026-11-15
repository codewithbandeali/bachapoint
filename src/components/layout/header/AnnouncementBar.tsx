'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Banknote, Truck, Zap, type LucideIcon } from 'lucide-react';

interface Message {
  id: string;
  Icon: LucideIcon;
  before: string;
  highlight: string;
  after?: string;
  href: string;
}

// Only offers the store already advertises (checkout, FAQ and product pages back each of these up).
const MESSAGES: Message[] = [
  { id: 'bank', Icon: Banknote, before: 'Pay with Bank Transfer & get', highlight: 'FLAT 5% OFF', href: '/collections/all' },
  { id: 'shipping', Icon: Truck, before: 'Free shipping on orders above', highlight: 'Rs. 4,999', href: '/shipping-returns' },
  { id: 'express', Icon: Zap, before: 'Express dispatch within', highlight: '24 hours', after: '· Cash on Delivery available', href: '/faq' },
];

const ROTATE_MS = 4500;

export default function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Respect the OS "reduce motion" setting: show the first message, no auto-rotation.
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const paused = hovered || reducedMotion;

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => setIndex(i => (i + 1) % MESSAGES.length), ROTATE_MS);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <div
      className="announcement-bar relative z-50 w-full select-none overflow-hidden bg-[#00a9df] text-white"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      {/* Soft light sweep that passes over the bar every few seconds (disabled for reduced motion) */}
      <span aria-hidden="true" className="announcement-shine pointer-events-none absolute inset-y-0 left-0 w-1/3" />

      <div className="extrokids-container relative flex h-[40px] items-center justify-center">
        {/* Message stack: the active one slides in from below, the previous one slides up and fades */}
        <div className="relative h-full w-full max-w-[720px] overflow-hidden" role="region" aria-roledescription="carousel" aria-label="Store offers">
          {MESSAGES.map((m, i) => {
            const active = i === index;
            const past = i === (index - 1 + MESSAGES.length) % MESSAGES.length;
            return (
              <Link
                key={m.id}
                href={m.href}
                tabIndex={active ? 0 : -1}
                aria-hidden={!active}
                className={`absolute inset-0 flex items-center justify-center gap-2 px-3 text-center text-[12px] font-semibold leading-tight sm:px-4 transition-all duration-500 ease-out motion-reduce:transition-none sm:text-[14px] ${
                  active
                    ? 'translate-y-0 opacity-100'
                    : past
                      ? '-translate-y-full opacity-0'
                      : 'translate-y-full opacity-0'
                }`}
              >
                <m.Icon className="h-4 w-4 shrink-0 text-[#F6B900]" strokeWidth={2.25} aria-hidden="true" />
                <span className="line-clamp-2 sm:truncate">
                  {m.before}{' '}
                  <span className="rounded-full bg-[#F6B900] px-2 py-[2px] font-extrabold text-[#172033]">{m.highlight}</span>
                  {m.after && <span className="hidden sm:inline"> {m.after}</span>}
                </span>
              </Link>
            );
          })}
        </div>

        {/* Progress dots show there is more than one offer */}
        <div aria-hidden="true" className="pointer-events-none absolute bottom-[3px] left-1/2 flex -translate-x-1/2 gap-1">
          {MESSAGES.map((m, i) => (
            <span key={m.id} className={`h-[3px] rounded-full transition-all duration-300 ${i === index ? 'w-4 bg-[#F6B900]' : 'w-1.5 bg-white/30'}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
