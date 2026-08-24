import assert from 'node:assert/strict';
import test from 'node:test';
import { buildEmbeddedCheckoutSession } from '../server/checkout-session.mjs';

const catalog = new Map([
  ['wp-0001', {
    id: 'wp-0001',
    title: 'Wedding Planner',
    price: 20.3,
    images: ['/products/wp-0001-1.jpg'],
    stock: 16,
  }],
]);

test('creates an embedded USD Checkout Session with US-only delivery and automatic tax', () => {
  const session = buildEmbeddedCheckoutSession({
    catalog,
    cartItems: [{ productId: 'wp-0001', quantity: 2 }],
    siteUrl: 'https://dustinvelora.com',
  });

  assert.equal(session.mode, 'payment');
  assert.equal(session.ui_mode, 'embedded');
  assert.deepEqual(session.adaptive_pricing, { enabled: false });
  assert.deepEqual(session.automatic_tax, { enabled: true });
  assert.equal(session.billing_address_collection, 'required');
  assert.deepEqual(session.shipping_address_collection, { allowed_countries: ['US'] });
  assert.equal(session.phone_number_collection.enabled, true);
  assert.equal(session.redirect_on_completion, 'always');
  assert.equal(session.return_url, 'https://dustinvelora.com/checkout/success/?session_id={CHECKOUT_SESSION_ID}');
  assert.equal(session.line_items[0].price_data.currency, 'usd');
  assert.equal(session.line_items[0].price_data.unit_amount, 2030);
  assert.equal(session.shipping_options[0].shipping_rate_data.fixed_amount.amount, 599);
});
