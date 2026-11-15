export interface NavigationItem {
  id: string;
  label: string;
  url?: string;
  icon?: string;
  badge?: string;
  badgeBg?: string;
  isMegaMenu?: boolean;
  targetSectionId?: string;
  /** Hide this item in the desktop bar below the given breakpoint (kept in the mobile drawer). */
  hideBelow?: 'xl';
  children?: NavigationItem[];
}
