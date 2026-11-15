import type { Metadata } from 'next';
import Link from 'next/link';
import InfoPage, { Prose } from '@/components/layout/InfoPage';
import { POLICY_LAST_UPDATED, SITE_NAME } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Terms & conditions',
  description: `The terms that apply when you use the ${SITE_NAME} website and place an order.`,
  alternates: { canonical: '/terms' },
};

export default function TermsPage() {
  return (
    <InfoPage title="Terms & conditions" subtitle="Please read these terms before placing an order." tone="purple">
      <Prose>
        <p className="text-[14px] text-[#687386]">Last updated: {POLICY_LAST_UPDATED}</p>
        <p>By using this website and placing an order with {SITE_NAME}, you agree to these terms.</p>

        <h2>Products and prices</h2>
        <ul>
          <li>Prices are in Pakistani Rupees (PKR).</li>
          <li>We work to keep product descriptions, images and stock information accurate, but small errors can occur. Colours and packaging may differ slightly from the photos.</li>
          <li>The price you pay is the price calculated when you place your order, including any shipping, discount and gift options you selected.</li>
        </ul>

        <h2>Orders</h2>
        <ul>
          <li>An order is placed when you complete checkout and receive an order number.</li>
          <li>We may contact you to confirm details, and may cancel or limit an order, for example if an item is out of stock, a price was shown incorrectly, or an order looks fraudulent. If we cancel an order you have already paid for, we will refund you.</li>
          <li>You must provide accurate delivery and contact details. Orders delayed by incorrect details are not our responsibility.</li>
        </ul>

        <h2>Payment</h2>
        <p>
          Available payment methods are shown at checkout. For cash on delivery orders above Rs. 10,000, an advance of Rs. 300 is
          required. Bank deposit orders receive the discount shown at checkout once payment is confirmed.
        </p>

        <h2>Delivery, cancellations and returns</h2>
        <p>
          See our <Link href="/shipping-returns">Shipping &amp; returns</Link> page for delivery times, costs, cancellations and returns.
        </p>

        <h2>Safe use of toys</h2>
        <p>
          Check the age guidance on each product. Children should be supervised while playing, and small parts can be a choking hazard
          for young children.
        </p>

        <h2>Using the website</h2>
        <p>
          You agree not to misuse the website, attempt to disrupt it, or access it by automated means to place orders or collect data.
          All content, logos and images on the website belong to {SITE_NAME} or its suppliers and may not be copied without permission.
        </p>

        <h2>Limitation of liability</h2>
        <p>
          To the extent permitted by law, {SITE_NAME} is not liable for indirect or consequential losses arising from the use of this
          website or the products purchased. Nothing in these terms limits any rights you have under applicable consumer protection law.
        </p>

        <h2>Changes</h2>
        <p>We may update these terms from time to time. The version on this page when you place your order applies to that order.</p>

        <h2>Contact</h2>
        <p>Questions about these terms? <Link href="/contact">Contact us</Link>.</p>
      </Prose>
    </InfoPage>
  );
}
