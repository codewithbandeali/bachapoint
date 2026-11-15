'use client';

import Image from 'next/image';
import Link from 'next/link';

interface AgeCategoryCardProps {
  id: string;
  image: string;
  title: string;
}

// Soft pastel tile behind each illustration; rotates through the brand accents (Design.md §13).
const TINTS: Record<string, string> = {
  infant: 'bg-[#FFF3C4]',
  toddler: 'bg-[#FFE5F1]',
  'pre-schooler': 'bg-[#E4F5FF]',
  'school-aged': 'bg-[#F2E8FF]',
  adolescent: 'bg-[#E4F8EE]',
};

export default function AgeCategoryCard({ id, image, title }: AgeCategoryCardProps) {
  return (
    <Link
      href={`/collections/age-${id}`}
      aria-label={title}
      className={`group block rounded-[16px] p-3 shadow-[0_2px_6px_rgba(20,30,50,.06)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(20,30,50,.10)] sm:p-4 ${TINTS[id] ?? 'bg-[#F5F7FA]'}`}
    >
      <div className="relative aspect-square w-full">
        <Image
          src={image}
          alt={title}
          fill
          className="object-contain transition-transform duration-200 group-hover:scale-[1.04]"
          sizes="(min-width: 1024px) 220px, (min-width: 768px) 160px, 45vw"
        />
      </div>
    </Link>
  );
}
