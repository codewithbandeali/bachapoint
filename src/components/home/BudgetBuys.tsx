'use client';

import Link from 'next/link';

export interface BudgetBuyItem {
  id: string;
  label: string;
  price: string;
  href: string;
  bgColor: string;
  shadowColor: string;
  outerBg: string;
}

const BUDGET_BUYS: BudgetBuyItem[] = [
  {
    id: 'under-99',
    label: 'Under',
    price: 'Rs 99',
    href: '/collections/toys-under-rs-99',
    bgColor: 'bg-gradient-to-b from-[#3b82f6] to-[#1d4ed8]',
    shadowColor: 'shadow-[#1e3a8a]',
    outerBg: 'bg-[#60a5fa]',
  },
  {
    id: 'under-199',
    label: 'Under',
    price: 'Rs 199',
    href: '/collections/toys-under-rs-199',
    bgColor: 'bg-gradient-to-b from-[#14b8a6] to-[#0f766e]',
    shadowColor: 'shadow-[#134e4a]',
    outerBg: 'bg-[#2dd4bf]',
  },
  {
    id: 'under-499',
    label: 'Under',
    price: 'Rs 499',
    href: '/collections/toys-under-rs-499',
    bgColor: 'bg-gradient-to-b from-[#a855f7] to-[#6b21a8]',
    shadowColor: 'shadow-[#581c87]',
    outerBg: 'bg-[#c084fc]',
  },
  {
    id: 'under-599',
    label: 'Under',
    price: 'Rs 599',
    href: '/collections/toys-under-rs-599',
    bgColor: 'bg-gradient-to-b from-[#ec4899] to-[#be185d]',
    shadowColor: 'shadow-[#831843]',
    outerBg: 'bg-[#f472b6]',
  },
  {
    id: 'under-799',
    label: 'Under',
    price: 'Rs 799',
    href: '/collections/toys-under-rs-799',
    bgColor: 'bg-gradient-to-b from-[#f97316] to-[#c2410c]',
    shadowColor: 'shadow-[#7c2d12]',
    outerBg: 'bg-[#fb923c]',
  },
  {
    id: 'under-999',
    label: 'Under',
    price: 'Rs 999',
    href: '/collections/toys-under-rs-999',
    bgColor: 'bg-gradient-to-b from-[#eab308] to-[#a16207]',
    shadowColor: 'shadow-[#713f12]',
    outerBg: 'bg-[#facc15]',
  },
];

export default function BudgetBuys() {
  return (
    <section id="budget-buys" className="w-full py-8 md:py-12 bg-white">
      <div className="max-w-[1370px] mx-auto px-4 xl:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-center mb-6 md:mb-10 w-full gap-4">
          <div className="flex-1 h-[1px] md:h-[2px] bg-[#121212]" />
          <h2 className="text-[16px] md:text-[22px] lg:text-[24px] font-extrabold text-[#232323] tracking-wider uppercase font-poppins text-center whitespace-nowrap px-2">
            BUDGET BUYS
          </h2>
          <div className="flex-1 h-[1px] md:h-[2px] bg-[#121212]" />
        </div>

        {/* 6 Price Badges Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 md:gap-5 justify-center items-center">
          {BUDGET_BUYS.map(item => (
            <Link
              key={item.id}
              href={item.href}
              className="group relative flex items-center justify-center transition-transform duration-300 ease-out hover:-translate-y-1.5"
            >
              {/* Outer Hexagon Layer */}
              <div className="relative w-full max-w-[170px] aspect-[1.1/1] flex items-center justify-center">
                {/* 3D Layered Card Container */}
                <div className={`w-full h-full rounded-[24px] ${item.outerBg} p-1.5 shadow-lg transition-shadow duration-300 group-hover:shadow-xl`}>
                  <div className={`w-full h-full rounded-[18px] ${item.bgColor} border-2 border-white/40 flex flex-col items-center justify-center text-white font-poppins shadow-inner p-2 text-center`}>
                    <span className="text-[13px] md:text-[15px] font-bold tracking-wide leading-none drop-shadow-sm">
                      {item.label}
                    </span>
                    <span className="text-[18px] md:text-[22px] font-extrabold tracking-tight leading-tight drop-shadow-md mt-0.5">
                      {item.price}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
