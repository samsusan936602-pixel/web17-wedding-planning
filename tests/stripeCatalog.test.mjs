import assert from 'node:assert/strict';
import test from 'node:test';
import { buildValidatedLineItems, shippingOptionsForSubtotal } from '../server/catalog.mjs';

const catalog = new Map([
  ['wp-0001', {
    id: 'wp-0001',
    title: 'Wedding Planner',
    price: 20.3,
    images: ['/products/wp-0001-1.jpg'],
    stock: 16,
  }],
]);

test('rebuilds Stripe line items from the catalog instead of browser prices', () => {
  const lineItems = buildValidatedLineItems(catalog, [{
    productId: 'wp-0001',
    quantity: 2,
    price: 0.01,
    title: 'Tampered title',
  }]);

  assert.deepEqual(lineItems, [{
    price_data: {
      currency: 'usd',
      product_data: { name: 'Wedding Planner' },
      unit_amount: 2030,
    },
    quantity: 2,
  }]);
});

test('rejects unknown or unavailable catalog items', () => {
  assert.throws(
    () => buildValidatedLineItems(catalog, [{ productId: 'unknown', quantity: 1 }]),
    /unavailable/i,
  );
});

test('uses every storefront shipping option and gives free standard shipping at $75', () => {
  assert.deepEqual(shippingOptionsForSubtotal(74.99), [{
    shipping_rate_data: {
      type: 'fixed_amount',
      fixed_amount: { amount: 599, currency: 'usd' },
      display_name: 'Standard Shipping',
      delivery_estimate: {
        minimum: { unit: 'business_day', value: 5 },
        maximum: { unit: 'business_day', value: 8 },
      },
    },
  }, {
    shipping_rate_data: {
      type: 'fixed_amount',
      fixed_amount: { amount: 1299, currency: 'usd' },
      display_name: 'Express Shipping',
      delivery_estimate: {
        minimum: { unit: 'business_day', value: 2 },
        maximum: { unit: 'business_day', value: 3 },
      },
    },
  }, {
    shipping_rate_data: {
      type: 'fixed_amount',
      fixed_amount: { amount: 2499, currency: 'usd' },
      display_name: 'Overnight Shipping',
      delivery_estimate: {
        minimum: { unit: 'business_day', value: 1 },
        maximum: { unit: 'business_day', value: 1 },
      },
    },
  }]);
  assert.deepEqual(shippingOptionsForSubtotal(75), [{
    shipping_rate_data: {
      type: 'fixed_amount',
      fixed_amount: { amount: 0, currency: 'usd' },
      display_name: 'Free Standard Shipping',
      delivery_estimate: {
        minimum: { unit: 'business_day', value: 5 },
        maximum: { unit: 'business_day', value: 8 },
      },
    },
  }, {
    shipping_rate_data: {
      type: 'fixed_amount',
      fixed_amount: { amount: 1299, currency: 'usd' },
      display_name: 'Express Shipping',
      delivery_estimate: {
        minimum: { unit: 'business_day', value: 2 },
        maximum: { unit: 'business_day', value: 3 },
      },
    },
  }, {
    shipping_rate_data: {
      type: 'fixed_amount',
      fixed_amount: { amount: 2499, currency: 'usd' },
      display_name: 'Overnight Shipping',
      delivery_estimate: {
        minimum: { unit: 'business_day', value: 1 },
        maximum: { unit: 'business_day', value: 1 },
      },
    },
  }]);
});
