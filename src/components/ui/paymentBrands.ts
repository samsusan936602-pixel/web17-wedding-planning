export const PAYMENT_BRANDS = [
  { id: 'visa', label: 'Visa', src: '/payment-icons/visa.svg' },
  { id: 'mastercard', label: 'Mastercard', src: '/payment-icons/mastercard.svg' },
  { id: 'amex', label: 'American Express', src: '/payment-icons/amex.svg' },
  { id: 'paypal', label: 'PayPal', src: '/payment-icons/paypal.svg' },
  { id: 'apple-pay', label: 'Apple Pay', src: '/payment-icons/apple-pay.svg' },
  { id: 'google-pay', label: 'Google Pay', src: '/payment-icons/google-pay.svg' },
  { id: 'shop-pay', label: 'Shop Pay', src: '/payment-icons/shop-pay.svg' },
] as const;

export type PaymentBrandId = (typeof PAYMENT_BRANDS)[number]['id'];

export const PAYMENT_BRAND_BY_ID = Object.fromEntries(
  PAYMENT_BRANDS.map((brand) => [brand.id, brand]),
) as Record<PaymentBrandId, (typeof PAYMENT_BRANDS)[number]>;

export const PAYMENT_METHODS = [
  { id: 'card', label: 'Credit Card', redirect: false },
  { id: 'paypal', label: 'PayPal', redirect: true },
  { id: 'apple-pay', label: 'Apple Pay', redirect: true },
  { id: 'google-pay', label: 'Google Pay', redirect: true },
  { id: 'shop-pay', label: 'Shop Pay', redirect: true },
] as const;

export type PaymentMethodId = (typeof PAYMENT_METHODS)[number]['id'];

export const getPaymentMethodLabel = (id: PaymentMethodId) =>
  PAYMENT_METHODS.find((method) => method.id === id)?.label ?? id;
