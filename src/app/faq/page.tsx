import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import InfoPage from '@/components/layout/InfoPage';
import { SITE_NAME } from '@/lib/site';

export const metadata: Metadata = {
  title: 'FAQs',
  description: `Answers about delivery, payment, cash on delivery and orders at ${SITE_NAME}.`,
  alternates: { canonical: '/faq' },
};

// Answers only restate what the store already advertises and what checkout actually does.
const FAQS: { q: string; a: string }[] = [
  {
    q: 'How long does delivery take?',
    a: 'Standard delivery arrives in 2-4 business days across Pakistan. Express priority dispatch is dispatched within 24 hours and arrives in 1-2 business days.',
  },
  {
    q: 'How much does shipping cost?',
    a: 'Standard delivery is Rs. 99 and express is Rs. 249. Standard delivery is free on orders of Rs. 4,999 and above.',
  },
  {
    q: 'Do you offer cash on delivery?',
    a: 'Yes, cash on delivery (COD) is available. For COD orders with a total above Rs. 10,000, an advance of Rs. 300 is required.',
  },
  {
    q: 'Which payment methods can I use?',
    a: 'You can pay by cash on delivery or by bank deposit. Online card and wallet payments are not available yet.',
  },
  {
    q: 'Is there a discount for paying by bank transfer?',
    a: 'Yes. Choosing bank deposit gives you 5% off your order subtotal at checkout.',
  },
  {
    q: 'How will I know my order was received?',
    a: 'Your order number is shown on the confirmation screen as soon as your order is placed. Keep it handy if you contact us.',
  },
  {
    q: 'Can I add gift wrap or a gift card?',
    a: 'Yes. On a product page choose gift wrap (Rs. 250) and/or a handwritten gift card (Rs. 200) before adding the item to your cart.',
  },
  {
    q: 'What if my item arrives damaged or is not what I ordered?',
    a: 'Please contact us as soon as possible after delivery with your order number and a photo, and we will help put it right. See our Shipping & returns page for details.',
  },
  {
    q: 'Do I need an account to order?',
    a: 'No. You can check out as a guest. Your cart and wishlist are saved on your device.',
  },
];

export default function FaqPage() {
  // Structured data for search engines; "<" is escaped so the JSON can never break out of the script tag.
  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  }).replace(/</g, '\\u003c');

  return (
    <InfoPage title="Frequently asked questions" subtitle="Quick answers about delivery, payment and orders." tone="purple">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />

      <div className="space-y-3">
        {FAQS.map(({ q, a }) => (
          <details key={q} className="group rounded-[12px] border border-[#EAEDEF] bg-white shadow-[0_2px_6px_rgba(20,30,50,.06)] open:border-[#F6B900]">
            <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-3 text-[16px] font-bold text-[#172033] [&::-webkit-details-marker]:hidden">
              {q}
              <ChevronDown className="h-5 w-5 shrink-0 text-[#687386] transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
            </summary>
            <p className="px-5 pb-5 text-[15px] leading-[1.7] text-[#515B6B]">{a}</p>
          </details>
        ))}
      </div>

      <p className="mt-8 text-center text-[15px] text-[#515B6B]">
        Still have a question? <Link href="/contact" className="font-bold text-[#1877C9] underline">Contact us</Link>.
      </p>
    </InfoPage>
  );
}
