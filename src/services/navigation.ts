import { NavigationItem } from '@/types';
import { MAIN_NAVIGATION } from '@/data/navigationData';

export const navigationService = {
  async getHeaderNavigation(): Promise<NavigationItem[]> {
    return MAIN_NAVIGATION;
  },
};
