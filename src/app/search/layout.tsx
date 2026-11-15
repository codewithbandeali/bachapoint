import type { Metadata } from 'next';

// Transactional / personal pages: unique title and canonical, kept out of search results.
export const metadata: Metadata = {
  title: 'Search results',
  description: 'Search toys, books and craft supplies at Bacha Pointe.',
  alternates: { canonical: '/search' },
  robots: { index: false, follow: true },
};

export default function SearchLayout({ children }: { children: React.ReactNode }) {
  return children;
}
