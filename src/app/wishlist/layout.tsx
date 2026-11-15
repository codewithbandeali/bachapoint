import type { Metadata } from 'next';

// Transactional / personal pages: unique title and canonical, kept out of search results.
export const metadata: Metadata = {
  title: 'My wishlist',
  description: 'Your saved Bacha Pointe favourites.',
  alternates: { canonical: '/wishlist' },
  robots: { index: false, follow: true },
};

export default function WishlistLayout({ children }: { children: React.ReactNode }) {
  return children;
}
