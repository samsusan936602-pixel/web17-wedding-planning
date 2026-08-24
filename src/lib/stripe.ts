import { loadStripe } from '@stripe/stripe-js';

// Publishable keys are intentionally exposed to the browser. Secret keys only
// exist in the payments API environment on the server.
export const stripePromise = loadStripe('pk_live_51U0NW646ycqt2KQ22HDuJCByvt9VplnTXBDTesFreG7sb9402J8GSMqirlAkzJmYnDQWNBAdxzCpKulVE1CC0c7F00lm7RK6x6');
