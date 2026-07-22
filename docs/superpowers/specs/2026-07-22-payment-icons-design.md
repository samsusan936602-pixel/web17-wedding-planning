# Everly & Grace Payment Marks Design

## Goal

Replace the small, inconsistent hand-drawn payment marks with a trustworthy shared payment-mark system that is legible in the dark footer and visually consistent in checkout.

## Visual Direction

Use the selected “Ivory unified cards” direction.

- Each footer mark sits in a 42 × 28 px warm-ivory tile.
- Tiles use a subtle charcoal border at low opacity and a 6 px corner radius.
- Brand artwork is optically centered and keeps its original aspect ratio and colors.
- Spacing is 8 px and wraps naturally on narrow screens.
- No shadows, gradients, animation, recoloring, or logo distortion are applied.

## Shared Component Architecture

`PaymentIcons.tsx` remains the public entry point and owns:

- A typed payment-brand registry.
- A reusable `PaymentMark` primitive.
- The footer `PaymentIcons` collection.
- Existing named exports used by checkout, preserving current imports where practical.

Payment artwork is stored locally under `public/payment-icons/` so the static export has no runtime dependency on third-party CDNs.

## Footer Behavior

The footer displays Visa, Mastercard, American Express, PayPal, Apple Pay, Google Pay, and Shop Pay in one shared ivory-card treatment. The current explanatory text remains, with wrapping that works at mobile widths.

## Checkout Behavior

- The credit-card method shows Visa, Mastercard, and American Express together.
- PayPal, Apple Pay, Google Pay, and Shop Pay each use the same shared mark assets.
- Shop Pay becomes selectable so the checkout choices match the accepted methods shown in the footer.
- Payment-method labels and redirect copy come from a configuration map rather than nested conditional text.
- Existing mock checkout behavior remains unchanged beyond correctly identifying the selected method.

## Accessibility

- Meaningful standalone marks expose an accessible brand name.
- Duplicate decorative marks inside already-labeled controls are hidden from assistive technology.
- Payment-method controls retain visible selected, hover, and keyboard-focus states.
- Tiles maintain sufficient contrast against both the charcoal footer and warm checkout background.

## Verification

- TypeScript and Next.js static build complete successfully.
- Footer marks are checked at desktop and mobile widths.
- Checkout payment selection is checked for all methods, including Shop Pay.
- Brand marks retain aspect ratio, remain legible, and do not overflow their tiles.

## Scope Boundaries

- This change does not connect a live payment gateway.
- It does not alter pricing, cart totals, checkout submission, or backend contracts.
- It does not redesign surrounding footer or checkout layouts.
