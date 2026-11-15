'use client';

import React from 'react';
import { Product } from '@/types';

interface ProductDescriptionTabProps {
  product: Product;
}

export default function ProductDescriptionTab({ product }: ProductDescriptionTabProps) {
  const productName = product?.name || 'Play And Learn Intelligence Book';

  return (
    <div className="font-poppins select-none">
      {/* Single Unified Product Description Section */}
      <div className="p-5 sm:p-7 md:p-8 bg-white border border-[#e6e6e6] rounded-xl shadow-2xs space-y-6">
        {/* Section Header */}
        <div className="border-b border-[#f1f5f9] pb-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-[#1e293b]">
                Product Overview & Details
              </h3>
              <p className="text-xs text-[#64748b] mt-0.5">
                Comprehensive details and feature breakdown for {productName}
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-[#e0f6fc] text-[#00a9df] px-3 py-1 rounded-full border border-[#b8e8f8]">
              ✓ Verified Premium Quality
            </span>
          </div>
        </div>

        {/* Main Description Paragraphs */}
        <div className="space-y-3.5 text-xs sm:text-[13px] text-[#334155] leading-relaxed">
          <p>
            {product?.description || (
              <>
                <strong>{productName}</strong> bachon ko healthy, interactive aur screen-free entertainment provide karne ke liye specially design kiya gaya hai. Vibrant illustrations, touch-and-learn activities aur tactile sensory feedback ke zariye bachay ghanto playfully engage rehte hain.
              </>
            )}
          </p>
          <p>
            Child development specialists ke standard recommendations ke mutabiq yeh product bachon ki early cognitive reasoning, fine motor skills, spatial coordination aur visual memory ko boost karta hai. Mobile phones aur tablets se attention divert karke physical curiosity aur learning create karne ke liye ideal choice hai.
          </p>
        </div>

        {/* Key Features & Benefits Grid */}
        <div className="pt-2">
          <h4 className="text-xs sm:text-sm font-bold text-[#1e293b] uppercase tracking-wider mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#00a9df]" />
            Key Features & Benefits
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div className="flex items-start gap-2.5 p-3 rounded-lg bg-[#f8fafc] border border-[#f1f5f9]">
              <span className="text-[#00a9df] font-bold text-sm shrink-0">✓</span>
              <div>
                <strong className="block text-xs font-bold text-[#1e293b]">100% Screen-Free Fun</strong>
                <span className="text-xs text-[#64748b] leading-tight">Mobile aur screens se chhutkara, healthy visual habit promote karta hai.</span>
              </div>
            </div>

            <div className="flex items-start gap-2.5 p-3 rounded-lg bg-[#f8fafc] border border-[#f1f5f9]">
              <span className="text-[#00a9df] font-bold text-sm shrink-0">✓</span>
              <div>
                <strong className="block text-xs font-bold text-[#1e293b]">Cognitive & Motor Skills</strong>
                <span className="text-xs text-[#64748b] leading-tight">Montessori inspired activities bachon ke problem-solving skills enhance karti hain.</span>
              </div>
            </div>

            <div className="flex items-start gap-2.5 p-3 rounded-lg bg-[#f8fafc] border border-[#f1f5f9]">
              <span className="text-[#00a9df] font-bold text-sm shrink-0">✓</span>
              <div>
                <strong className="block text-xs font-bold text-[#1e293b]">Child-Safe & Non-Toxic Build</strong>
                <span className="text-xs text-[#64748b] leading-tight">Smooth laser-cut rounded edges aur odorless, BPA-free certified materials.</span>
              </div>
            </div>

            <div className="flex items-start gap-2.5 p-3 rounded-lg bg-[#f8fafc] border border-[#f1f5f9]">
              <span className="text-[#00a9df] font-bold text-sm shrink-0">✓</span>
              <div>
                <strong className="block text-xs font-bold text-[#1e293b]">Durable & Wipe-Clean Pages</strong>
                <span className="text-xs text-[#64748b] leading-tight">High-density tear-resistant finish jo toddler handling aur spills easily resist kare.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Package Content / In the Box */}
        <div className="pt-2 border-t border-[#f1f5f9]">
          <h4 className="text-xs sm:text-sm font-bold text-[#1e293b] uppercase tracking-wider mb-2.5 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#00a9df]" />
            What&apos;s In The Box
          </h4>
          <p className="text-xs text-[#64748b] mb-2">
            Har unit completely brand new aur factory sealed condition mein ship hota hai:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#334155]">
            <li className="flex items-center gap-2">
              <span className="text-[#00a9df]">📦</span>
              <span>1x Interactive Learning Unit / Kit</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-[#00a9df]">🖊️</span>
              <span>1x Child-Friendly Interactive Pen / Accessories</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-[#00a9df]">📖</span>
              <span>1x Quick-Start User & Activity Guide</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-[#00a9df]">🛡️</span>
              <span>1x Protective Storage Packaging Box</span>
            </li>
          </ul>
        </div>

        {/* Bottom Guarantee Banner */}
        <div className="pt-3 border-t border-[#f1f5f9] flex flex-wrap items-center justify-between gap-3 text-xs font-semibold text-[#00a9df]">
          <span className="flex items-center gap-1.5">
            <span>✓</span> 100% Quality Inspected
          </span>
          <span className="flex items-center gap-1.5">
            <span>✓</span> Safe for Kids 3+ Years
          </span>
          <span className="flex items-center gap-1.5">
            <span>✓</span> Ready to Gift Packaging
          </span>
        </div>
      </div>
    </div>
  );
}
