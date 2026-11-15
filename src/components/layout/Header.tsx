'use client';

import HeaderComponent from './header/Header';
import { MAIN_NAVIGATION } from '@/data/navigationData';

export default function Header() {
  return (
    <HeaderComponent
      navigationItems={MAIN_NAVIGATION}
      wishlistCount={0}
      cartCount={0}
    />
  );
}
