import { buildValidatedLineItems, shippingOptionsForSubtotal } from './catalog.mjs';

export function buildEmbeddedCheckoutSession({ catalog, cartItems, siteUrl }) {
  const lineItems = buildValidatedLineItems(catalog, cartItems);
  const subtotal = lineItems.reduce(
    (sum, item) => sum + item.price_data.unit_amount * item.quantity,
    0,
  ) / 100;

  return {
    mode: 'payment',
    ui_mode: 'embedded',
    line_items: lineItems,
    adaptive_pricing: { enabled: false },
    automatic_tax: { enabled: true },
    billing_address_collection: 'required',
    phone_number_collection: { enabled: true },
    shipping_address_collection: { allowed_countries: ['US'] },
    shipping_options: shippingOptionsForSubtotal(subtotal),
    redirect_on_completion: 'always',
    return_url: `${siteUrl}/checkout/success/?session_id={CHECKOUT_SESSION_ID}`,
    customer_creation: 'always',
  };
}
