'use client';

import Image from 'next/image';
import Link from 'next/link';
import SectionHeading from '@/components/common/SectionHeading';

export interface SkillCategoryItem {
  id: string;
  title: string;
  image: string;
}

const SKILL_CATEGORIES: SkillCategoryItem[] = [
  {
    id: 'fine-motor-skill-development',
    title: 'Fine Motor Skills',
    image: '/assets/images/categories/skills/fine_motor_skills_300x300.webp',
  },
  {
    id: 'gross-motor-skill-development',
    title: 'Gross Motor Skills',
    image: '/assets/images/categories/skills/gross_motor_skills_300x300.webp',
  },
  {
    id: 'cognitive-skill-development',
    title: 'Cognitive Skills',
    image: '/assets/images/categories/skills/cognitive_skills_300x300.png',
  },
  {
    id: 'linguistic-skill-development',
    title: 'Linguistic Skills',
    image: '/assets/images/categories/skills/linguistic_skills_300x300.webp',
  },
  {
    id: 'numeracy-skill-development',
    title: 'Numeracy Skills',
    image: '/assets/images/categories/skills/numeracy_skills_300x300.png',
  },
  {
    id: 'problem-solving-skill-development',
    title: 'Problem Solving',
    image: '/assets/images/categories/skills/problem_solving_skills_300x300.webp',
  },
];

export default function DevelopChildSkills() {
  return (
    <section id="develop-child-skills" className="w-full section-y bg-[#EFF8FF]">
      <div className="extrokids-container">
        <SectionHeading
          title="Develop your child's skills"
          subtitle="Through play, your child can learn and grow"
          accent="blue"
        />

        {/* Light-blue section, individual white cards (Design.md §16) */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 xl:grid-cols-6">
          {SKILL_CATEGORIES.map(item => (
            <Link
              key={item.id}
              href={`/collections/${item.id}`}
              aria-label={item.title}
              className="group relative block overflow-hidden rounded-[12px] border border-white bg-white shadow-[0_2px_6px_rgba(20,30,50,.06)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(20,30,50,.10)]"
            >
              <div className="relative w-full aspect-square overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  sizes="(min-width: 1280px) 220px, (min-width: 640px) 33vw, 50vw"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

