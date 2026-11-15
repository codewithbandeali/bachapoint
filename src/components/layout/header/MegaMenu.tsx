'use client';

import Link from 'next/link';
import { NavigationItem } from '@/types';

interface MegaMenuProps {
  item: NavigationItem;
  isOpen?: boolean;
  onClose?: () => void;
}

export default function MegaMenu({ item, isOpen = false, onClose }: MegaMenuProps) {
  if (!item.children || item.children.length === 0) return null;

  return (
    <div
      className={`absolute top-full left-0 min-w-[230px] max-w-[280px] bg-white border border-[#e6e6e6] shadow-xl rounded-b-md p-2 transition-all duration-200 z-50 ${
        isOpen
          ? 'opacity-100 visible'
          : 'opacity-0 invisible group-hover:opacity-100 group-hover:visible'
      }`}
    >
      <div className="flex flex-col space-y-0.5 max-h-[420px] overflow-y-auto custom-scrollbar">
        {item.children.map(child => (
          <Link
            key={child.id}
            href={child.url || `/collections/${child.id}`}
            onClick={onClose}
            className="text-left text-[12px] font-medium text-[#232323] hover:text-[#ff8b21] hover:bg-[#fff9f3] transition-colors py-2 px-3 rounded block capitalize tracking-normal cursor-pointer w-full border-b border-[#f7f7f7] last:border-b-0"
          >
            <span>{child.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

