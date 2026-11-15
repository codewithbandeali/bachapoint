'use client';

import { useState } from 'react';
import { NavigationItem } from '@/types';
import AnnouncementBar from './AnnouncementBar';
import DesktopHeader from './DesktopHeader';
import MainNavigation from './MainNavigation';
import MobileHeader from './MobileHeader';
import MobileMenu from './MobileMenu';

interface HeaderProps {
  navigationItems: NavigationItem[];
  wishlistCount?: number;
  cartCount?: number;
}

export default function Header({
  navigationItems,
  wishlistCount = 0,
  cartCount = 0,
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    // display: contents makes the sticky nav / mobile bar stick against the whole page,
    // not just this wrapper (a sticky child can't outlive its parent's height).
    <header className="contents">
      {/* Top Announcement Bar */}
      <AnnouncementBar />

      {/* Main Desktop Header */}
      <DesktopHeader />

      {/* Main Navigation Bar (Desktop) */}
      <MainNavigation items={navigationItems} />

      {/* Mobile Header Bar */}
      <MobileHeader
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        cartCount={cartCount}
      />

      {/* Mobile Navigation Drawer */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        items={navigationItems}
      />
    </header>
  );
}
