import type { Metadata } from 'next';
import InfoPage from '@/components/layout/InfoPage';
import TrackOrderForm from '@/components/track/TrackOrderForm';

export const metadata: Metadata = {
  title: 'Track my order',
  description: 'Ask for the latest status of your Bacha Pointe order using your order number and phone number.',
  alternates: { canonical: '/track-order' },
};

export default function TrackOrderPage() {
  return (
    <InfoPage title="Track my order" subtitle="Enter your order number and phone number and we'll send you the latest status." tone="blue">
      <TrackOrderForm />
    </InfoPage>
  );
}
