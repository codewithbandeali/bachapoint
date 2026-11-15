import type { Metadata } from 'next';

// Transactional / personal pages: unique title and canonical, kept out of search results.
export const metadata: Metadata = {
  title: 'Secure checkout',
  description: 'Complete your Bacha Pointe order: delivery details, payment method and order review.',
  alternates: { canonical: '/checkout' },
  robots: { index: false, follow: true },
};

export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
