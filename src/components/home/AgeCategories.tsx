'use client';

import AgeCategoryCard from './AgeCategoryCard';
import SectionHeading from '@/components/common/SectionHeading';

export interface AgeCategoryData {
  id: string;
  title: string;
  image: string;
}

const AGE_CATEGORIES: AgeCategoryData[] = [
  {
    id: 'infant',
    title: 'Toys For Infant (0-1 year)',
    image: '/assets/images/categories/stage/infant-300x300.png',
  },
  {
    id: 'toddler',
    title: 'Toys For Toddler (1-3 years)',
    image: '/assets/images/categories/stage/toodler-300x300.png',
  },
  {
    id: 'pre-schooler',
    title: 'Toys For Pre Schooler (3-6 years)',
    image: '/assets/images/categories/stage/Pre-schooler-300x300.png',
  },
  {
    id: 'school-aged',
    title: 'Toys For School Aged (6-11 years)',
    image: '/assets/images/categories/stage/Aged-300x300.png',
  },
  {
    id: 'adolescent',
    title: 'Toys For Adolescent (11-19 years)',
    image: '/assets/images/categories/stage/Adolescent-300x300.png',
  },
];

export default function AgeCategories() {
  return (
    <section id="shop-by-age" className="w-full section-y bg-white">
      <div className="extrokids-container">
        <SectionHeading
          title="Shop by age"
          subtitle="Find the right toy for every stage of growing up"
          accent="yellow"
        />

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 md:gap-4">
          {AGE_CATEGORIES.map(category => (
            <AgeCategoryCard
              key={category.id}
              id={category.id}
              image={category.image}
              title={category.title}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
