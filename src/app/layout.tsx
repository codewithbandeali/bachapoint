import type { Metadata } from 'next';
import { Poppins, Nunito_Sans } from 'next/font/google';
import './globals.css';
import { SITE_NAME, SITE_URL } from '@/lib/site';

// Headings: Poppins. Body, product titles, prices, buttons: Nunito Sans (Design.md §4).
const poppins = Poppins({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
});

const nunito = Nunito_Sans({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-nunito',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} - Online Toy Store for Kids`,
    template: `%s | ${SITE_NAME}`,
  },
  description: `Shop children toys, educational games, learning puzzles, and developmental activity sets at ${SITE_NAME}.`,
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    title: `${SITE_NAME} - Online Toy Store for Kids`,
    description: `Shop children toys, educational games, learning puzzles, and developmental activity sets at ${SITE_NAME}.`,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: 'en_PK',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} - Online Toy Store for Kids`,
    description: `Shop children toys, educational games, learning puzzles, and developmental activity sets at ${SITE_NAME}.`,
  },
};

import { CartProvider } from '@/context/CartContext';
import { WishlistProvider } from '@/context/WishlistContext';
import CartDrawer from '@/components/common/CartDrawer';
import WhatsAppWidget from '@/components/common/WhatsAppWidget';
import { LiveCatalogProvider } from '@/context/LiveCatalogContext';
import { getLiveOverlay } from '@/lib/woocommerce';

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Live WooCommerce prices/stock (cached 5 min; empty if WordPress is unreachable -> built-in data).
  const overlay = await getLiveOverlay();

  return (
    <html lang="en" className={`${poppins.variable} ${nunito.variable}`} suppressHydrationWarning>
      <body className="antialiased bg-white text-[#232323] min-h-screen flex flex-col" suppressHydrationWarning>
        <LiveCatalogProvider overlay={overlay}>
          <CartProvider>
            <WishlistProvider>
              {children}
              <CartDrawer />
              <WhatsAppWidget />
            </WishlistProvider>
          </CartProvider>
        </LiveCatalogProvider>
      </body>
    </html>
  );
}
