import Link from 'next/link';
import { Heart, PackageCheck, ShoppingBag, UserRound } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

interface AccountUnavailableProps {
  title: string;
  intro: string;
}

/**
 * Customer accounts need a real authentication backend. Until one exists we do not
 * collect emails or passwords (and never fake a "signed in" state).
 */
export default function AccountUnavailable({ title, intro }: AccountUnavailableProps) {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />

      <main className="flex flex-1 items-center justify-center bg-[#FAFBFC] px-4 py-12 md:py-16">
        <div className="w-full max-w-lg rounded-[20px] border border-[#EAEDEF] bg-white p-8 text-center shadow-[0_4px_12px_rgba(20,30,50,.08)] md:p-10">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF3C4] text-[#B98200]">
            <UserRound className="h-8 w-8" strokeWidth={1.75} aria-hidden="true" />
          </span>

          <h1 className="mt-5 font-poppins text-[28px] font-bold text-[#172033]">{title}</h1>
          <p className="mx-auto mt-2 max-w-sm text-[16px] text-[#515B6B]">{intro}</p>

          <ul className="mx-auto mt-6 max-w-xs space-y-3 text-left text-[15px] text-[#242A35]">
            <li className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E4F8EE] text-[#168A52]">
                <ShoppingBag className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
              Shop and check out as a guest
            </li>
            <li className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFE5F1] text-[#C9196C]">
                <Heart className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
              Your cart and wishlist are saved on this device
            </li>
            <li className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E4F5FF] text-[#1877C9]">
                <PackageCheck className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
              Order confirmation is shown right after checkout
            </li>
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link href="/collections/all" className="btn-yellow h-12 px-6">
              Start shopping
            </Link>
            <Link href="/cart" className="btn-secondary-extrokids h-12 px-6">
              View cart
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
