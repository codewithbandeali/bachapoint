'use client';

import React from 'react';
import { Product } from '@/types';

interface ProductSpecificationsTabProps {
  product: Product;
}

export default function ProductSpecificationsTab({ product }: ProductSpecificationsTabProps) {
  const specs = [
    { label: 'Brand / Vendor', value: product?.vendor || 'Bacha Pointe' },
    { label: 'Category', value: 'Educational Toys & Learning Games' },
    { label: 'Recommended Age', value: '3+ Years (Toddlers, Preschool & Kindergarten)' },
    { label: 'Primary Material', value: 'Eco-Friendly Non-Toxic Wood / Laminated Board & Child-Grade Plastic' },
    { label: 'Safety Standards', value: 'EN71 & ASTM Certified (100% BPA-Free & Lead-Free)' },
    { label: 'Edge Finish', value: 'Smooth Laser-Cut Rounded Edges (Zero Sharp Corners)' },
    { label: 'Item Dimensions', value: 'Approx. 26 cm x 22 cm x 2.5 cm' },
    { label: 'Product Weight', value: 'Approx. 350g - 450g (Lightweight for toddler hands)' },
    { label: 'Operation Mode', value: 'Manual / Safe Low-Voltage Touch Audio (Child-Safe)' },
    { label: 'Country of Origin', value: 'Authentic Import (Strict Quality Tested)' },
    { label: 'Condition', value: '100% Brand New & Factory Sealed' },
    { label: 'Care & Cleaning', value: 'Wipe gently with dry or slightly damp cloth (Do not soak)' },
  ];

  return (
    <div className="font-poppins select-none">
      {/* Single Unified Product Specifications Section */}
      <div className="p-5 sm:p-7 md:p-8 bg-white border border-[#e6e6e6] rounded-xl shadow-2xs space-y-5">
        {/* Section Header */}
        <div className="border-b border-[#f1f5f9] pb-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-[#1e293b]">
                Technical & Material Specifications
              </h3>
              <p className="text-xs text-[#64748b] mt-0.5">
                Complete verified specifications and material safety compliance
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-[#e0f6fc] text-[#00a9df] px-3 py-1 rounded-full border border-[#b8e8f8]">
              ✓ Official Certified Spec
            </span>
          </div>
        </div>

        {/* Specifications Table */}
        <div className="border border-[#e2e8f0] rounded-lg overflow-hidden">
          <table className="w-full text-left text-xs sm:text-[13px] border-collapse">
            <tbody>
              {specs.map((item, index) => (
                <tr
                  key={index}
                  className={`border-b border-[#f1f5f9] last:border-b-0 transition-colors hover:bg-[#f8fafc] ${
                    index % 2 === 0 ? 'bg-[#fafafa]' : 'bg-white'
                  }`}
                >
                  <td className="w-1/3 sm:w-2/5 p-3 sm:p-3.5 font-bold text-[#334155] border-r border-[#f1f5f9]">
                    {item.label}
                  </td>
                  <td className="w-2/3 sm:w-3/5 p-3 sm:p-3.5 text-[#1e293b] font-medium">
                    {item.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Bottom Safety & Quality Guarantee */}
        <div className="pt-3 border-t border-[#f1f5f9] flex flex-wrap items-center justify-between gap-3 text-xs font-semibold text-[#00a9df]">
          <span className="flex items-center gap-1.5">
            <span>✓</span> 100% Authentic Quality
          </span>
          <span className="flex items-center gap-1.5">
            <span>✓</span> Child-Safe Materials
          </span>
          <span className="flex items-center gap-1.5">
            <span>✓</span> Inspected Before Dispatch
          </span>
        </div>
      </div>
    </div>
  );
}
