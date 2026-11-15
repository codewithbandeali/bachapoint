import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

interface InfoPageProps {
  title: string;
  subtitle?: string;
  /** Tailwind gradient classes for the banner. */
  tone?: 'yellow' | 'pink' | 'blue' | 'purple';
  children: React.ReactNode;
  /** Keep narrow for long-form text (policies) or wide for card layouts. */
  width?: 'narrow' | 'wide';
}

const TONES = {
  yellow: 'from-[#FFF3C4] via-[#FFF0DF] to-[#FFE5F1]',
  pink: 'from-[#FFE5F1] via-[#F2E8FF] to-[#E4F5FF]',
  blue: 'from-[#E4F5FF] via-[#F2E8FF] to-[#FFE5F1]',
  purple: 'from-[#F2E8FF] via-[#FFE5F1] to-[#FFF3C4]',
} as const;

/** Shared shell for static content pages: header, breadcrumb, banner, content, footer. */
export default function InfoPage({ title, subtitle, tone = 'yellow', children, width = 'narrow' }: InfoPageProps) {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />

      <main className="flex-1 pb-16 pt-4 md:pt-6">
        <div className="extrokids-container">
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-[14px] text-[#515B6B]">
            <Link href="/" className="hover:text-[#B98200] hover:underline">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="font-semibold text-[#172033]">{title}</span>
          </nav>

          <div className={`mb-8 rounded-[20px] bg-gradient-to-r px-6 py-8 md:px-10 md:py-12 ${TONES[tone]}`}>
            <h1 className="font-poppins text-[30px] font-extrabold leading-tight text-[#172033] md:text-[40px]">{title}</h1>
            {subtitle && <p className="mt-2 max-w-2xl text-[16px] text-[#515B6B] md:text-[18px]">{subtitle}</p>}
          </div>

          <div className={width === 'narrow' ? 'mx-auto max-w-3xl' : 'mx-auto max-w-5xl'}>{children}</div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

/** Typography for long-form policy text. */
export function Prose({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="space-y-4 text-[16px] leading-[1.7] text-[#242A35]
        [&_h2]:mt-10 [&_h2]:font-poppins [&_h2]:text-[24px] [&_h2]:font-bold [&_h2]:text-[#172033]
        [&_h3]:mt-6 [&_h3]:font-poppins [&_h3]:text-[18px] [&_h3]:font-bold [&_h3]:text-[#172033]
        [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-6 [&_a]:font-semibold [&_a]:text-[#1877C9] [&_a]:underline"
    >
      {children}
    </div>
  );
}
