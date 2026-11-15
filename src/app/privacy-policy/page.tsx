import type { Metadata } from 'next';
import Link from 'next/link';
import InfoPage, { Prose } from '@/components/layout/InfoPage';
import { POLICY_LAST_UPDATED, SITE_NAME } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy policy',
  description: `How ${SITE_NAME} collects, uses and protects your personal information.`,
  alternates: { canonical: '/privacy-policy' },
};

export default function PrivacyPolicyPage() {
  return (
    <InfoPage title="Privacy policy" subtitle="What we collect, why we collect it and how it is protected." tone="blue">
      <Prose>
        <p className="text-[14px] text-[#687386]">Last updated: {POLICY_LAST_UPDATED}</p>
        <p>
          This policy explains how {SITE_NAME} handles your personal information when you browse our store and place an order.
        </p>

        <h2>Information we collect</h2>
        <p>When you place an order we ask for the details needed to deliver it:</p>
        <ul>
          <li>Your name, phone number and (optionally) email address</li>
          <li>Your delivery address, city and postal code, and any delivery notes you add</li>
          <li>Billing details, if you use a different billing address</li>
          <li>The items in your order, your delivery speed and your chosen payment method</li>
          <li>Your email address, if you subscribe to our newsletter. Ask us at any time and we will remove it.</li>
        </ul>
        <p>
          We do not ask you to create an account, and we do not collect passwords. We do not collect card numbers on this website.
        </p>

        <h2>How we use it</h2>
        <ul>
          <li>To process, deliver and support your order</li>
          <li>To contact you about your order, for example about delivery</li>
          <li>To prevent abuse and keep the website secure</li>
        </ul>
        <p>We do not sell your personal information.</p>

        <h2>Data stored on your device</h2>
        <p>
          Your cart and wishlist are saved in your browser&apos;s local storage so they are still there when you come back. This
          stays on your device and you can clear it at any time from your browser settings or by emptying your cart and wishlist.
        </p>

        <h2>Third parties</h2>
        <ul>
          <li>
            <strong>WhatsApp:</strong> if you choose to message us on WhatsApp, the chat is handled by WhatsApp under its own privacy
            policy.
          </li>
          <li>
            <strong>Delivery and payment providers:</strong> we share only what is needed to deliver your order or process your payment.
          </li>
        </ul>

        <h2>Security</h2>
        <p>
          Orders are sent to us over an encrypted connection, and we check and limit the information the website accepts. No system is
          perfectly secure, so please do not send sensitive information such as card numbers in messages or delivery notes.
        </p>

        <h2>Your choices</h2>
        <p>
          You can ask us what information we hold about you, or ask us to correct or delete it, by <Link href="/contact">contacting us</Link>.
          Some information may need to be kept for legal or accounting reasons.
        </p>

        <h2>Children</h2>
        <p>Our store is intended for parents, families and gift buyers. We do not knowingly collect information from children.</p>

        <h2>Changes</h2>
        <p>We may update this policy from time to time. The latest version is always on this page.</p>
      </Prose>
    </InfoPage>
  );
}
