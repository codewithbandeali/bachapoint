import type { Metadata } from 'next';
import AccountUnavailable from '@/components/account/AccountUnavailable';

export const metadata: Metadata = {
  title: 'My account',
  robots: { index: false, follow: false },
};

export default function AccountPage() {
  return (
    <AccountUnavailable
      title="My account is coming soon"
      intro="Order history and saved details aren't available yet. For now you can browse, save favourites and check out as a guest."
    />
  );
}
