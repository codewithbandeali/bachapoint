import type { Metadata } from 'next';
import Link from 'next/link';
import InfoPage, { Prose } from '@/components/layout/InfoPage';
import { POLICY_LAST_UPDATED, SITE_NAME } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Shipping & returns',
  description: `Delivery times, shipping costs, cancellations and returns at ${SITE_NAME}.`,
  alternates: { canonical: '/shipping-returns' },
};

export default function ShippingReturnsPage() {
  return (
    <InfoPage title="Shipping & returns" subtitle="How delivery, cancellations and returns work." tone="pink">
      <Prose>
        <p className="text-[14px] text-[#687386]">Last updated: {POLICY_LAST_UPDATED}</p>
        <h2>Delivery</h2>
        <p>We deliver across Pakistan. You can choose a delivery speed at checkout:</p>
        <ul>
          <li><strong>Standard delivery:</strong> 2-4 business days. Rs. 99, or free on orders of Rs. 4,999 and above.</li>
          <li><strong>Express priority dispatch:</strong> dispatched within 24 hours, arriving in 1-2 business days. Rs. 249.</li>
        </ul>
        <p>Delivery times are estimates and can be affected by your city, public holidays or courier delays.</p>

        <h2>Payment</h2>
        <p>
          Cash on delivery (COD) and bank deposit are available. For bank deposit, we contact you with our account details after you place your order. Bank deposit orders receive 5% off the order
          subtotal. For COD orders with a total above Rs. 10,000, an advance of Rs. 300 is required.
        </p>

        <h2>Cancellations</h2>
        <p>
          If you need to change or cancel an order, please <Link href="/contact">contact us</Link> as soon as possible with your
          order number. We can usually only change an order before it has been dispatched.
        </p>

        <h2>Damaged or incorrect items</h2>
        <p>
          Please check your parcel when it arrives. If an item is damaged, faulty or not what you ordered, contact us as soon as
          possible after delivery with your order number and a clear photo, and we will work with you to put it right.
        </p>

        <h2>Returns</h2>
        <p>
          To start a return, <Link href="/contact">contact us</Link> with your order number and the reason. Items should be
          unused and in their original packaging. Return shipping costs and refund timing are confirmed with you when your return
          is approved.
        </p>
      </Prose>
    </InfoPage>
  );
}
