'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { NavigationItem } from '@/types';
import MegaMenu from './MegaMenu';

interface MainNavigationProps {
  items: NavigationItem[];
}

export default function MainNavigation({ items }: MainNavigationProps) {
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setActiveMenuId(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveMenuId(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleItemClick = (item: NavigationItem) => {
    const hasChildren = item.children && item.children.length > 0;

    if (hasChildren) {
      setActiveMenuId(prev => (prev === item.id ? null : item.id));
    }

    const targetId = item.targetSectionId || 'top-selling-toys';
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCloseMegaMenu = () => {
    setActiveMenuId(null);
  };

  return (
    <nav
      ref={navRef}
      aria-label="Main"
      className="sticky top-0 z-40 hidden w-full select-none bg-[#F6B900] shadow-[0_4px_12px_rgba(20,30,50,.08)] lg:block"
    >
      <div className="extrokids-container w-full">
        <ul className="m-0 flex w-full list-none items-center justify-between p-0">
          {items.map(item => {
            const hasChildren = item.children && item.children.length > 0;
            const isOpen = activeMenuId === item.id;

            const content = (
              <>
                <span>{item.label}</span>

                {item.badge && (
                  <span
                    className="ml-1.5 shrink-0 rounded-full px-2 py-[2px] text-xs font-extrabold uppercase leading-tight tracking-wide text-white"
                    style={{ backgroundColor: item.badgeBg || '#F52D91' }}
                  >
                    {item.badge}
                  </span>
                )}
              </>
            );

            // Dark text on yellow (Design.md §2.4); 42px bar, 13px bold, hover pill.
            const className = `inline-flex h-[44px] items-center rounded-[8px] px-2 xl:px-3 text-[#172033] text-[12.5px] xl:text-[13.5px] 2xl:text-[14px] font-bold whitespace-nowrap transition-colors duration-150 hover:bg-[#172033]/10 focus-visible:bg-[#172033]/10 cursor-pointer`;

            return (
              <li
                key={item.id}
                className={`relative group items-center shrink-0 ${item.hideBelow === 'xl' ? 'hidden xl:flex' : 'flex'}`}
                onMouseEnter={() => hasChildren && setActiveMenuId(item.id)}
                onMouseLeave={() => hasChildren && setActiveMenuId(null)}
              >
                <Link
                  href={item.url || `/collections/${item.id}`}
                 
                  className={className}
                  onClick={() => setActiveMenuId(null)}
                >
                  {content}
                </Link>

                {hasChildren && (
                  <MegaMenu
                    item={item}
                    isOpen={isOpen}
                    onClose={handleCloseMegaMenu}
                  />
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
