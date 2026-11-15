import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  /** Optional "View all" link shown to the right of the heading. */
  href?: string;
  hrefLabel?: string;
  /** Accent colour of the small bar next to the title. */
  accent?: 'yellow' | 'pink' | 'blue' | 'purple';
  /** Render on a coloured background (keeps text dark and readable). */
  align?: 'left' | 'center';
  as?: 'h1' | 'h2';
}

const ACCENTS = {
  yellow: 'bg-[#F6B900]',
  pink: 'bg-[#F52D91]',
  blue: 'bg-[#36A9E1]',
  purple: 'bg-[#B985EF]',
} as const;

/**
 * One heading treatment for every homepage section (Design.md §4):
 * Poppins, sentence case, consistent scale, optional "View all" action.
 */
export default function SectionHeading({
  title,
  subtitle,
  href,
  hrefLabel = 'View all',
  accent = 'yellow',
  align = 'center',
  as: Tag = 'h2',
}: SectionHeadingProps) {
  const centered = align === 'center';

  return (
    <div
      className={`mb-[18px] md:mb-6 flex flex-col gap-1 ${
        centered ? 'items-center text-center' : 'items-start text-left'
      } ${href && !centered ? 'sm:flex-row sm:items-end sm:justify-between' : ''}`}
    >
      <div className={centered ? 'flex flex-col items-center' : ''}>
        <Tag className="font-poppins text-[24px] md:text-[30px] font-bold leading-tight text-[#172033]">
          {title}
        </Tag>
        <span
          aria-hidden="true"
          className={`mt-2 block h-1 w-12 rounded-full ${ACCENTS[accent]}`}
        />
        {subtitle && (
          <p className="mt-2 max-w-xl text-[15px] md:text-[16px] text-[#515B6B]">{subtitle}</p>
        )}
      </div>

      {href && (
        <Link
          href={href}
          className={`inline-flex items-center gap-1.5 rounded-full border border-[#DCE1E8] bg-white px-4 py-2 text-[14px] font-bold text-[#172033] transition-colors duration-150 hover:bg-[#F6B900] hover:border-[#F6B900] ${
            centered ? 'mt-3' : ''
          }`}
        >
          {hrefLabel}
          <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
