import type { Metadata } from 'next';
import AccountUnavailable from '@/components/account/AccountUnavailable';

export const metadata: Metadata = {
  title: 'Create an account',
  robots: { index: false, follow: false },
};

export default function RegisterPage() {
  return (
    <AccountUnavailable
      title="Accounts are coming soon"
      intro="Registration isn't open yet, and you don't need an account to order. Browse, add to cart and check out as a guest."
    />
  );
}
