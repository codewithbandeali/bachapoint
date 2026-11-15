import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />
      <main className="flex flex-1 items-center justify-center bg-[#FAFBFC] px-4 py-16 sm:py-24">
        <div className="w-full max-w-md text-center">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#FFF3C4] font-poppins text-[34px] font-extrabold text-[#B98200]">
            404
          </div>
          <h1 className="mt-6 font-poppins text-[28px] font-bold text-[#172033] sm:text-[32px]">Oops! Page not found</h1>
          <p className="mx-auto mt-2 max-w-sm text-[16px] text-[#515B6B]">
            The product or page you&apos;re looking for doesn&apos;t exist or may have moved.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link href="/" className="btn-yellow h-12 px-8">Back to home</Link>
            <Link href="/collections/all" className="btn-secondary-extrokids h-12 px-8">Browse all toys</Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
