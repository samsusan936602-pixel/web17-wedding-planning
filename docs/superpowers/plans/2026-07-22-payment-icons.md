# Payment Marks Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the hand-drawn payment SVGs with a shared, local, accessible payment-mark system used consistently by the footer and checkout.

**Architecture:** A pure TypeScript registry defines accepted brands and checkout methods, a React presentation component renders local SVG artwork, and footer/checkout consume those shared contracts. Payment artwork lives under `public/payment-icons/`, preserving the static-export architecture and avoiding runtime CDN dependencies.

**Tech Stack:** Next.js 14 App Router, React 18, TypeScript 5.5, Tailwind CSS 3.4, Node 24 built-in test runner.

---

## File Map

- Create `src/components/ui/paymentBrands.ts`: typed brand and checkout-method registry.
- Create `tests/paymentBrands.test.mjs`: registry, method-label, and local-asset contract tests.
- Create `public/payment-icons/*.svg`: seven local brand assets.
- Modify `src/components/ui/PaymentIcons.tsx`: accessible logo and ivory-tile presentation.
- Modify `src/app/checkout/page.tsx`: shared payment-method configuration and Shop Pay option.
- Modify `package.json`: add the Node test command.

### Task 1: Define and test the payment registry

**Files:**
- Create: `tests/paymentBrands.test.mjs`
- Create: `src/components/ui/paymentBrands.ts`
- Modify: `package.json`

- [ ] **Step 1: Write the failing registry contract test**

```js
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
```

- [ ] **Step 2: Add the test script and run the test to verify failure**

Add to `package.json`:

```json
"test": "node --test tests/paymentBrands.test.mjs"
```

Run: `npm test`

Expected: FAIL because `src/components/ui/paymentBrands.ts` does not exist.

- [ ] **Step 3: Implement the typed registry**

```ts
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
```

- [ ] **Step 4: Acquire the seven exact SVG assets**

Download these sources without modifying their paths, proportions, or colors:

```text
https://api.iconify.design/logos:visa.svg
https://api.iconify.design/logos:mastercard.svg
https://api.iconify.design/logos:amex.svg
https://api.iconify.design/logos:paypal.svg
https://api.iconify.design/logos:apple-pay.svg
https://api.iconify.design/logos:google-pay.svg
https://commons.wikimedia.org/wiki/Special:Redirect/file/Shop_Pay_logo.svg
```

Save them as `public/payment-icons/{visa,mastercard,amex,paypal,apple-pay,google-pay,shop-pay}.svg`.

- [ ] **Step 5: Run the registry tests**

Run: `npm test`

Expected: 3 tests pass.

### Task 2: Replace the payment mark component

**Files:**
- Modify: `src/components/ui/PaymentIcons.tsx`

- [ ] **Step 1: Replace handcrafted SVG paths with shared local artwork**

Implement `PaymentLogo`, `PaymentMark`, named compatibility exports, and the seven-mark footer collection. The key contract is:

```tsx
export const PaymentMark = ({ brand, className = '', decorative = false }: PaymentMarkProps) => {
  const paymentBrand = PAYMENT_BRAND_BY_ID[brand];

  return (
    <span
      className={`inline-flex h-7 w-[42px] shrink-0 items-center justify-center rounded-md border border-charcoal/10 bg-[#FFFDF9] px-1.5 ${className}`}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : paymentBrand.label}
      aria-hidden={decorative || undefined}
    >
      <img
        src={paymentBrand.src}
        alt=""
        className="block max-h-4 max-w-full object-contain"
      />
    </span>
  );
};
```

`PaymentIcons` maps `PAYMENT_BRANDS` to `PaymentMark` with `gap-2`, while named exports render bare `PaymentLogo` images for compact checkout compositions.

- [ ] **Step 2: Run registry tests and the TypeScript compiler**

Run: `npm test`

Expected: 3 tests pass.

Run: `npx tsc --noEmit`

Expected: exit code 0 with no diagnostics.

### Task 3: Unify checkout presentation and copy

**Files:**
- Modify: `src/app/checkout/page.tsx:10,18,133-169,188-191`

- [ ] **Step 1: Type checkout state and create method-specific icon content**

Import `PAYMENT_METHODS`, `PaymentMethodId`, `getPaymentMethodLabel`, `PaymentMark`, and the three card-brand logo exports. Type state as:

```tsx
const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>('card');
```

Render the card option with Visa, Mastercard, and American Express together; render every wallet option with a decorative `PaymentMark`.

- [ ] **Step 2: Render five responsive method buttons with accessible state**

Use `grid-cols-2 md:grid-cols-5`; add `aria-pressed={paymentMethod === method.id}` and `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2`. Keep the rose-gold selected state and ivory payment tiles.

- [ ] **Step 3: Replace nested redirect and review labels**

```tsx
{paymentMethod !== 'card' && (
  <p className="rounded bg-blush/20 p-4 text-sm text-charcoal/60">
    You'll be redirected to {getPaymentMethodLabel(paymentMethod)} to complete your purchase securely.
  </p>
)}
```

Use `getPaymentMethodLabel(paymentMethod)` in the review step too.

- [ ] **Step 4: Run automated verification**

Run: `npm test`

Expected: 3 tests pass.

Run: `npx tsc --noEmit`

Expected: exit code 0.

Run: `npm run build`

Expected: successful static export with no TypeScript or build errors.

### Task 4: Visual QA and completion

**Files:**
- Verify: footer on `/`
- Verify: payment step on `/checkout/`

- [ ] **Step 1: Start the app on the documented port**

Run: `npx next dev -p 8080`

Expected: Next.js reports ready on port 8080.

- [ ] **Step 2: Verify footer at desktop and mobile widths**

Confirm all seven tiles are legible, use equal outer dimensions, preserve logo aspect ratios, and wrap without overflow.

- [ ] **Step 3: Verify checkout methods**

With cart data present, confirm five method choices render, Shop Pay can be selected, focus is visible, and redirect/review copy uses the correct label.

- [ ] **Step 4: Commit the implementation**

```bash
git add package.json tests/paymentBrands.test.mjs src/components/ui/paymentBrands.ts src/components/ui/PaymentIcons.tsx src/app/checkout/page.tsx public/payment-icons
git commit -m "fix: unify payment brand marks"
```
