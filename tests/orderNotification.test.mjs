import assert from 'node:assert/strict';
import test from 'node:test';
import { buildOrderNotification } from '../server/order-notification.mjs';

test('builds a support order notification without rendering customer input as HTML', () => {
  const message = buildOrderNotification({
    id: 'cs_live_123',
    amount_total: 5264,
    currency: 'usd',
    customer_details: { email: 'buyer@example.com', name: '<Buyer>' },
    shipping_details: {
      name: '<Buyer>',
      address: {
        line1: '123 Main St',
        line2: null,
        city: 'San Jose',
        state: 'CA',
        postal_code: '95110',
        country: 'US',
      },
    },
  }, [{ description: 'Wedding Planner', quantity: 2, amount_total: 4060 }]);

  assert.equal(message.subject, 'New paid order cs_live_123');
  assert.match(message.html, /&lt;Buyer&gt;/);
  assert.doesNotMatch(message.html, /<Buyer>/);
  assert.match(message.html, /\$52\.64/);
  assert.match(message.html, /Wedding Planner × 2/);
});
