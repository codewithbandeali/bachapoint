import type { Metadata } from 'next';
import { Mail, MessageCircle, Phone } from 'lucide-react';
import InfoPage from '@/components/layout/InfoPage';
import { CONTACT_EMAIL, CONTACT_PHONE, SITE_NAME, WHATSAPP_NUMBER } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact us',
  description: `Get in touch with ${SITE_NAME} about orders, delivery or product questions.`,
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  // Only channels that are actually configured are shown: no placeholder numbers or dead forms.
  const channels = [
    WHATSAPP_NUMBER && {
      key: 'wa',
      Icon: MessageCircle,
      title: 'WhatsApp',
      text: 'Message us for order help, delivery questions or gift ideas.',
      cta: 'Chat on WhatsApp',
      href: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi ${SITE_NAME}, I have a question.`)}`,
      external: true,
      tint: 'bg-[#E4F8EE] text-[#168A52]',
    },
    CONTACT_EMAIL && {
      key: 'mail',
      Icon: Mail,
      title: 'Email',
      text: CONTACT_EMAIL,
      cta: 'Send an email',
      href: `mailto:${CONTACT_EMAIL}`,
      external: false,
      tint: 'bg-[#E4F5FF] text-[#1877C9]',
    },
    CONTACT_PHONE && {
      key: 'tel',
      Icon: Phone,
      title: 'Phone',
      text: CONTACT_PHONE,
      cta: 'Call us',
      href: `tel:${CONTACT_PHONE.replace(/[^\d+]/g, '')}`,
      external: false,
      tint: 'bg-[#FFE5F1] text-[#C9196C]',
    },
  ].filter(Boolean) as Array<{
    key: string; Icon: typeof Mail; title: string; text: string; cta: string; href: string; external: boolean; tint: string;
  }>;

  return (
    <InfoPage title="Contact us" subtitle="Questions about an order, delivery or a product? We're happy to help." tone="blue" width="wide">
      {channels.length > 0 ? (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {channels.map(({ key, Icon, title, text, cta, href, external, tint }) => (
            <li key={key} className="flex flex-col rounded-[16px] border border-[#EAEDEF] bg-white p-6 shadow-[0_2px_6px_rgba(20,30,50,.06)]">
              <span className={`flex h-12 w-12 items-center justify-center rounded-full ${tint}`}>
                <Icon className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
              </span>
              <h2 className="mt-4 font-poppins text-[20px] font-bold text-[#172033]">{title}</h2>
              <p className="mt-1 flex-1 break-words text-[15px] text-[#515B6B]">{text}</p>
              <a
                href={href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="btn-yellow mt-5 h-11"
              >
                {cta}
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mx-auto max-w-lg rounded-[16px] border border-[#EAEDEF] bg-white p-8 text-center shadow-[0_2px_6px_rgba(20,30,50,.06)]">
          <h2 className="font-poppins text-[22px] font-bold text-[#172033]">Contact details are being set up</h2>
          <p className="mt-2 text-[15px] text-[#515B6B]">
            Our support channels will appear here shortly. In the meantime, your order confirmation will have everything you need.
          </p>
        </div>
      )}
    </InfoPage>
  );
}
