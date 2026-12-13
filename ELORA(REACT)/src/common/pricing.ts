// Pricing rules taken from the ELORA front-end (cart.html / checkout.html)
export const FREE_SHIPPING_THRESHOLD = 75; // "Complimentary shipping on orders over $75"
const STANDARD_RATE = 6;                   // charged only below the threshold
const EXPRESS_RATE = 15;
const TAX_RATE = 0.07;                     // estimated tax
export const COUPONS: Record<string, number> = { ELORA10: 0.1 };

const round = (n: number) => Math.round(n * 100) / 100;

export function shippingOptions(subtotal: number) {
  return [
    { method: 'standard', label: 'Standard Delivery', eta: '3-5 business days', price: subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : STANDARD_RATE },
    { method: 'express', label: 'Express Delivery', eta: '1-2 business days', price: EXPRESS_RATE },
    { method: 'pickup', label: 'Store Pickup', eta: 'Ready within 24 hours (F-7 Islamabad)', price: 0 },
  ];
}

export function calculateTotals(subtotal: number, couponCode?: string, shippingMethod = 'standard') {
  const option = shippingOptions(subtotal).find((o) => o.method === shippingMethod);
  const shipping = option ? option.price : 0;
  const rate = couponCode ? COUPONS[couponCode.toUpperCase()] || 0 : 0;
  const discount = round(subtotal * rate);
  const tax = round((subtotal - discount) * TAX_RATE);
  const total = round(subtotal - discount + shipping + tax);
  return {
    subtotal: round(subtotal), discount, shipping, tax, total,
    amountToFreeShipping: round(Math.max(FREE_SHIPPING_THRESHOLD - subtotal, 0)),
  };
}
