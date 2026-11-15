import { Banknote, MailCheck, Truck, MapPin, type LucideIcon } from 'lucide-react';

interface TrustItem {
  id: string;
  title: string;
  text: string;
  Icon: LucideIcon;
  tint: string;
}

// Design.md §24 — the four delivery/trust promises already advertised by the store.
const ITEMS: TrustItem[] = [
  { id: 'cod', title: 'COD available', text: 'Pay at your door', Icon: Banknote, tint: 'bg-[#E4F8EE] text-[#168A52]' },
  { id: 'confirm', title: 'Order confirmation', text: 'For every order', Icon: MailCheck, tint: 'bg-[#E4F5FF] text-[#1877C9]' },
  { id: 'dispatch', title: 'Timely dispatch', text: 'Quick delivery', Icon: Truck, tint: 'bg-[#FFF0DF] text-[#B96B00]' },
  { id: 'tracking', title: 'Tracking updates', text: 'On your delivery', Icon: MapPin, tint: 'bg-[#FFE5F1] text-[#C9196C]' },
];

export default function TrustBadges() {
  return (
    <section aria-label="Shopping benefits" className="bg-white py-8 md:py-10">
      <div className="extrokids-container">
        <ul className="grid grid-cols-1 gap-3 rounded-[16px] bg-[#EFF8FF] p-3 sm:grid-cols-2 sm:p-4 lg:grid-cols-4">
          {ITEMS.map(({ id, title, text, Icon, tint }) => (
            <li key={id} className="flex items-center gap-3 rounded-[12px] bg-white px-4 py-3 shadow-[0_2px_6px_rgba(20,30,50,.06)]">
              <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${tint}`}>
                <Icon className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-[15px] font-extrabold text-[#172033]">{title}</span>
                <span className="mt-0.5 text-[13px] text-[#515B6B]">{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
