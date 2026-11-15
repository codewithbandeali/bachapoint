'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ChevronRight, X } from 'lucide-react';
import { NavigationItem } from '@/types';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  items: NavigationItem[];
}

export default function MobileMenu({ isOpen, onClose, items }: MobileMenuProps) {
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});
  const closeRef = useRef<HTMLButtonElement>(null);

  // Lock page scroll, close on Escape, and move focus into the drawer while it is open.
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
      previous?.focus?.();
    };
  }, [isOpen, onClose]);

  const toggleExpand = (id: string) => {
    setExpandedItems(prev => ({ ...prev, [id]: !prev[id] }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex" role="dialog" aria-modal="true" aria-label="Main menu">
      {/* Backdrop */}
      <div onClick={onClose} className="fixed inset-0 bg-[#102B57]/60" aria-hidden="true" />

      {/* Drawer */}
      <div className="relative z-10 flex h-full w-[86%] max-w-sm flex-col bg-white shadow-[0_12px_32px_rgba(20,30,50,.12)]">
        <div className="flex items-center justify-between bg-[#F6B900] px-4 py-3">
          <span className="font-poppins text-[18px] font-bold text-[#172033]">Menu</span>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-[#172033] transition-colors hover:bg-[#172033]/10"
            aria-label="Close menu"
          >
            <X className="h-6 w-6" strokeWidth={2.25} aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-3 py-2">
          <ul>
            {items.map(item => {
              const hasChildren = !!item.children && item.children.length > 0;
              const isExpanded = !!expandedItems[item.id];
              const rowClass =
                'flex min-h-[48px] flex-1 items-center gap-2 text-left text-[16px] font-bold text-[#172033] hover:text-[#B98200]';

              const content = (
                <>
                  <span>{item.label}</span>
                  {item.badge && (
                    <span
                      className="rounded-full px-2 py-[2px] text-xs font-extrabold leading-tight text-white"
                      style={{ backgroundColor: item.badgeBg || '#F52D91' }}
                    >
                      {item.badge}
                    </span>
                  )}
                </>
              );

              return (
                <li key={item.id} className="border-b border-[#EAEDEF]">
                  <div className="flex items-center justify-between">
                    {hasChildren ? (
                      <button
                        type="button"
                        onClick={() => toggleExpand(item.id)}
                        aria-expanded={isExpanded}
                        className={`${rowClass} cursor-pointer`}
                      >
                        {content}
                        <ChevronRight
                          className={`ml-auto h-5 w-5 text-[#687386] transition-transform duration-200 ${isExpanded ? 'rotate-90' : ''}`}
                          aria-hidden="true"
                        />
                      </button>
                    ) : (
                      <Link href={item.url || `/collections/${item.id}`} onClick={onClose} className={rowClass}>
                        {content}
                      </Link>
                    )}
                  </div>

                  {hasChildren && isExpanded && (
                    <ul className="mb-2 ml-1 space-y-0.5 border-l-2 border-[#F6B900] pl-3">
                      {item.children?.map(child => (
                        <li key={child.id}>
                          <Link
                            href={child.url || `/collections/${child.id}`}
                            onClick={onClose}
                            className="flex min-h-[44px] items-center text-[15px] font-semibold text-[#242A35] hover:text-[#B98200]"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="space-y-3 border-t border-[#EAEDEF] bg-[#FAFBFC] p-4">
          <Link href="/wishlist" onClick={onClose} className="btn-secondary-extrokids h-12 w-full">
            My wishlist
          </Link>
          <p className="text-center text-[13px] text-[#515B6B]">Free shipping on orders above Rs. 4,999</p>
        </div>
      </div>
    </div>
  );
}
