// Same rules as the NestJS backend (src/common/pricing.ts)
export const FREE_SHIPPING_THRESHOLD = 75;
export const COUPONS = { ELORA10: 0.1 };
const TAX_RATE = 0.07;

export const SHIPPING_METHODS = [
  { id: 'standard', label: 'Standard Delivery', eta: '3 – 5 business days' },
  { id: 'express', label: 'Express Delivery', eta: '1 – 2 business days' },
  { id: 'pickup', label: 'Store Pickup', eta: 'Ready within 24 hours · F-7 Islamabad' },
];

export function shippingCost(method, subtotal) {
  if (method === 'express') return 15;
  if (method === 'pickup') return 0;
  return subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 6; // standard
}

const round = (n) => Math.round(n * 100) / 100;

export function calculateTotals(subtotal, couponCode, method = 'standard') {
  const rate = couponCode ? COUPONS[couponCode] || 0 : 0;
  const discount = round(subtotal * rate);
  const shipping = shippingCost(method, subtotal);
  const tax = round((subtotal - discount) * TAX_RATE);
  const total = round(subtotal - discount + shipping + tax);
  return { subtotal: round(subtotal), discount, shipping, tax, total };
}

export const money = (n) => `$${n.toFixed(2)}`;
