import type { Metadata } from 'next';

// Transactional / personal pages: unique title and canonical, kept out of search results.
export const metadata: Metadata = {
  title: 'Shopping cart',
  description: 'Review the items in your Bacha Pointe cart before checkout.',
  alternates: { canonical: '/cart' },
  robots: { index: false, follow: true },
};

export default function CartLayout({ children }: { children: React.ReactNode }) {
  return children;
}
