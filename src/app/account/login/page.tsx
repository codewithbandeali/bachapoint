import type { Metadata } from 'next';
import AccountUnavailable from '@/components/account/AccountUnavailable';

export const metadata: Metadata = {
  title: 'Sign in',
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <AccountUnavailable
      title="Accounts are coming soon"
      intro="Sign-in isn't available yet, and you don't need an account to order. Browse, add to cart and check out as a guest."
    />
  );
}
