import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import test from 'node:test';

import {
  PAYMENT_BRANDS,
  PAYMENT_METHODS,
  getPaymentMethodLabel,
} from '../src/components/ui/paymentBrands.ts';

const workspaceRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

test('exposes the seven accepted payment brands in display order', () => {
  assert.deepEqual(
    PAYMENT_BRANDS.map(({ id }) => id),
    ['visa', 'mastercard', 'amex', 'paypal', 'apple-pay', 'google-pay', 'shop-pay'],
  );
});

test('offers card and four wallet methods at checkout', () => {
  assert.deepEqual(
    PAYMENT_METHODS.map(({ id }) => id),
    ['card', 'paypal', 'apple-pay', 'google-pay', 'shop-pay'],
  );
  assert.equal(getPaymentMethodLabel('shop-pay'), 'Shop Pay');
  assert.equal(PAYMENT_METHODS.find(({ id }) => id === 'card')?.redirect, false);
});

test('every payment brand points to a local SVG asset', () => {
  for (const brand of PAYMENT_BRANDS) {
    assert.match(brand.src, /^\/payment-icons\/[a-z-]+\.svg$/);
    assert.equal(existsSync(path.join(workspaceRoot, 'public', brand.src)), true, brand.id);
  }
});
