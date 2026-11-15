export type DeliverySpeed = 'standard' | 'express';
/**
 * Payment methods the store can really fulfil today. Online gateways (PayFast, Easypaisa,
 * JazzCash, cards) are NOT integrated, so they are not offered. Add a method here only
 * after it works end to end.
 */
export type PaymentMethod = 'cod' | 'bank_deposit';

export const FREE_SHIPPING_THRESHOLD = 4999;
export const STANDARD_SHIPPING = 99;
export const EXPRESS_SHIPPING = 249;
export const BANK_DEPOSIT_DISCOUNT_RATE = 0.05;

export const DELIVERY_SPEEDS: readonly DeliverySpeed[] = ['standard', 'express'];
export const PAYMENT_METHODS: readonly PaymentMethod[] = ['cod', 'bank_deposit'];

export interface OrderTotals {
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
}

/** Shipping/discount rules shared by the checkout UI and the order API. */
export function computeTotals(subtotal: number, speed: DeliverySpeed, payment: PaymentMethod): OrderTotals {
  const standard = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING;
  const shipping = speed === 'express' ? EXPRESS_SHIPPING : standard;
  const discount = payment === 'bank_deposit' ? Math.round(subtotal * BANK_DEPOSIT_DISCOUNT_RATE) : 0;
  return { subtotal, shipping, discount, total: subtotal + shipping - discount };
}
