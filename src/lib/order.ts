import type { Product } from '@/types';
import { findProductById, GIFT_CARD_PRICE, GIFT_WRAP_PRICE, MAX_GIFT_NOTE_LENGTH, MAX_QTY_PER_LINE } from '@/lib/catalog';
import { CITIES, PK_MOBILE_RE, PROVINCES, normalisePkPhone } from '@/lib/locations';
import {
  computeTotals,
  DELIVERY_SPEEDS,
  PAYMENT_METHODS,
  type DeliverySpeed,
  type OrderTotals,
  type PaymentMethod,
} from '@/lib/pricing';

export interface OrderLine {
  id: string;
  name: string;
  sku?: string;
  /** WooCommerce product id (present when the live catalogue was reachable). */
  wcId?: number;
  unitPrice: number;
  quantity: number;
  giftWrap: boolean;
  giftCard: boolean;
  giftCardNote: string;
  lineTotal: number;
}

export interface ValidOrder {
  customer: { fullName: string; phone: string; email: string; address: string; province: string; city: string; cityOther: string; postalCode: string; notes: string };
  billing: { type: 'same' | 'different'; fullName: string; address: string; city: string; postalCode: string; phone: string };
  deliverySpeed: DeliverySpeed;
  paymentMethod: PaymentMethod;
  lines: OrderLine[];
  totals: OrderTotals;
}

export type ValidationResult =
  | { ok: true; order: ValidOrder }
  | { ok: false; errors: Record<string, string> };

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

/** Trim, drop control characters and angle brackets (data may reach email/HTML sinks), cap length. */
export function cleanText(value: unknown, max: number): string {
  if (typeof value !== 'string') return '';
  // eslint-disable-next-line no-control-regex
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, max);
}

/** Remove spaces/dashes/brackets; keep a leading + and digits only. */
export function cleanPhone(value: unknown): string {
  if (typeof value !== 'string') return '';
  const compact = normalisePkPhone(value);
  const normalised = compact.startsWith('+') ? `+${compact.slice(1).replace(/\D/g, '')}` : compact.replace(/\D/g, '');
  return normalised.slice(0, 16);
}

const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,255}\.[^\s@]{2,}$/;
const POSTAL_RE = /^\d{4,6}$/;

/**
 * `lookup` resolves a cart id to a trusted product. The orders API passes one with live
 * WooCommerce prices/stock layered on; the default is the built-in catalogue.
 */
export function validateOrder(input: unknown, lookup: (id: unknown) => Product | undefined = findProductById): ValidationResult {
  const errors: Record<string, string> = {};
  if (!isObj(input)) return { ok: false, errors: { _: 'Invalid request.' } };

  // ---- customer ----
  const c = isObj(input.customer) ? input.customer : {};
  const customer = {
    fullName: cleanText(c.fullName, 80),
    phone: cleanPhone(c.phone),
    email: cleanText(c.email, 120).toLowerCase(),
    address: cleanText(c.address, 300),
    province: cleanText(c.province, 40),
    city: cleanText(c.city, 40),
    cityOther: cleanText(c.cityOther, 60),
    postalCode: cleanText(c.postalCode, 10),
    notes: cleanText(c.notes, 300),
  };
  if (customer.fullName.length < 2) errors.fullName = 'Please enter your full name.';
  if (!PK_MOBILE_RE.test(customer.phone)) errors.phone = 'Enter a valid mobile number, e.g. 0312 3456789 or +92 312 3456789.';
  if (customer.address.length < 5) errors.address = 'Please enter your complete delivery address.';
  if (!(PROVINCES as readonly string[]).includes(customer.province)) errors.province = 'Please select your province.';
  if (!(CITIES as readonly string[]).includes(customer.city)) errors.city = 'Please select a valid city.';
  else if (customer.city === 'Other' && customer.cityOther.length < 2) errors.cityOther = 'Please enter your city.';
  if (customer.email && !EMAIL_RE.test(customer.email)) errors.email = 'Please enter a valid email address.';
  if (customer.postalCode && !POSTAL_RE.test(customer.postalCode)) errors.postalCode = 'Postal code must be 4-6 digits.';

  // ---- billing ----
  const b = isObj(input.billing) ? input.billing : {};
  const billingType = b.type === 'different' ? 'different' : 'same';
  const billing = {
    type: billingType as 'same' | 'different',
    fullName: cleanText(b.fullName, 80),
    address: cleanText(b.address, 300),
    city: cleanText(b.city, 40),
    postalCode: cleanText(b.postalCode, 10),
    phone: cleanPhone(b.phone),
  };
  if (billingType === 'different') {
    if (billing.fullName.length < 2) errors.billingFullName = 'Billing name is required.';
    if (billing.address.length < 5) errors.billingAddress = 'Billing address is required.';
    if (!(CITIES as readonly string[]).includes(billing.city)) errors.billingCity = 'Please select a valid billing city.';
    if (billing.phone && !PK_MOBILE_RE.test(billing.phone)) errors.billingPhone = 'Enter a valid mobile number.';
  }

  // ---- delivery / payment ----
  const deliverySpeed = input.deliverySpeed as DeliverySpeed;
  const paymentMethod = input.paymentMethod as PaymentMethod;
  if (!DELIVERY_SPEEDS.includes(deliverySpeed)) errors.deliverySpeed = 'Invalid delivery option.';
  if (!PAYMENT_METHODS.includes(paymentMethod)) errors.paymentMethod = 'Invalid payment method.';

  // ---- items: ONLY ids/quantities are trusted; names and prices come from the catalog ----
  const lines: OrderLine[] = [];
  if (!Array.isArray(input.items) || input.items.length === 0 || input.items.length > 30) {
    errors.items = 'Your cart is empty or too large.';
  } else {
    for (const raw of input.items) {
      if (!isObj(raw)) { errors.items = 'Invalid cart item.'; break; }
      const product = lookup(raw.id);
      if (!product) { errors.items = 'A product in your cart is no longer available.'; break; }
      if (product.stockStatus !== 'instock') { errors.items = `"${product.name}" is out of stock.`; break; }
      const quantity = Number(raw.quantity);
      if (!Number.isInteger(quantity) || quantity < 1 || quantity > MAX_QTY_PER_LINE) {
        errors.items = `Quantity must be between 1 and ${MAX_QTY_PER_LINE}.`;
        break;
      }
      const giftWrap = raw.giftWrap === true;
      const giftCard = raw.giftCard === true;
      const giftCardNote = giftCard ? cleanText(raw.giftCardNote, MAX_GIFT_NOTE_LENGTH) : '';
      const unitPrice = product.price + (giftWrap ? GIFT_WRAP_PRICE : 0) + (giftCard ? GIFT_CARD_PRICE : 0);
      lines.push({
        id: String(product.id),
        name: product.name,
        sku: product.sku,
        wcId: product.wcId,
        unitPrice,
        quantity,
        giftWrap,
        giftCard,
        giftCardNote,
        lineTotal: unitPrice * quantity,
      });
    }
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  const subtotal = lines.reduce((sum, l) => sum + l.lineTotal, 0);
  const totals = computeTotals(subtotal, deliverySpeed, paymentMethod);
  return { ok: true, order: { customer, billing, deliverySpeed, paymentMethod, lines, totals } };
}
