import type { Metadata } from 'next';
import Link from 'next/link';
import { BookOpen, Puzzle, ShieldCheck, Sparkles } from 'lucide-react';
import InfoPage from '@/components/layout/InfoPage';
import { SITE_NAME } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About us',
  description: `Learn about ${SITE_NAME}: toys, educational games, books and craft supplies that help children play, learn and grow.`,
  alternates: { canonical: '/about' },
};

const VALUES = [
  { Icon: Puzzle, title: 'Play with purpose', text: 'Toys and games chosen to build real skills, from fine motor and problem solving to numeracy and language.', tint: 'bg-[#FFF3C4] text-[#B98200]' },
  { Icon: BookOpen, title: 'Books and creativity', text: 'Story books, activity books and craft supplies for every age from infants to adolescents.', tint: 'bg-[#F2E8FF] text-[#7A3FC4]' },
  { Icon: ShieldCheck, title: 'Parent-friendly shopping', text: 'Clear prices, cash on delivery and simple checkout, so buying a gift is easy.', tint: 'bg-[#E4F8EE] text-[#168A52]' },
  { Icon: Sparkles, title: 'Made for families', text: 'Shop by age, by skill or by category and find the right thing faster.', tint: 'bg-[#FFE5F1] text-[#C9196C]' },
];

export default function AboutPage() {
  return (
    <InfoPage
      title={`About ${SITE_NAME}`}
      subtitle="Toys, books and craft supplies that help children play, learn and grow."
      tone="yellow"
      width="wide"
    >
      <div className="mx-auto max-w-3xl space-y-4 text-[17px] leading-[1.7] text-[#242A35]">
        <p>
          {SITE_NAME} is an online store for children&apos;s toys, educational games, books and craft supplies, delivered across Pakistan.
          We believe the best learning happens through play, so everything we sell is picked to be fun first and useful for growing minds.
        </p>
        <p>
          You can shop by age, by the skill you want to build, or by category. If you are not sure what to choose, message us and we will help.
        </p>
      </div>

      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {VALUES.map(({ Icon, title, text, tint }) => (
          <li key={title} className="flex gap-4 rounded-[16px] border border-[#EAEDEF] bg-white p-5 shadow-[0_2px_6px_rgba(20,30,50,.06)]">
            <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${tint}`}>
              <Icon className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-poppins text-[18px] font-bold text-[#172033]">{title}</h2>
              <p className="mt-1 text-[15px] text-[#515B6B]">{text}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-10 flex flex-col items-center gap-3 rounded-[20px] bg-[#EFF8FF] p-8 text-center">
        <h2 className="font-poppins text-[24px] font-bold text-[#172033]">Ready to start playing?</h2>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/collections/all" className="btn-yellow h-12 px-8">Shop all toys</Link>
          <Link href="/contact" className="btn-secondary-extrokids h-12 px-8">Contact us</Link>
        </div>
      </div>
    </InfoPage>
  );
}
