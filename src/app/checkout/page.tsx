'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { EmbeddedCheckout, EmbeddedCheckoutProvider } from '@stripe/react-stripe-js';
import { Lock } from 'lucide-react';
import { useCart } from '@/lib/context/CartContext';
import { formatPrice, calculateShipping } from '@/lib/utils';
import { stripePromise } from '@/lib/stripe';

export default function CheckoutPage() {
  const { items, subtotal } = useCart();
  const [mounted, setMounted] = useState(false);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [isStartingCheckout, setIsStartingCheckout] = useState(false);

  const checkoutItems = useMemo(
    () => items.map(({ productId, quantity }) => ({ productId, quantity })),
    [items],
  );
  const standardShipping = calculateShipping(subtotal);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!mounted || checkoutItems.length === 0) {
      setClientSecret(null);
      return;
    }

    const controller = new AbortController();
    setClientSecret(null);
    setCheckoutError(null);
    setIsStartingCheckout(true);

    fetch('/api/checkout/session', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ items: checkoutItems }),
      signal: controller.signal,
    })
      .then(async (response) => {
        const payload = await response.json();
        if (!response.ok || !payload.clientSecret) {
          throw new Error(payload.error || 'Unable to start secure checkout.');
        }
        return payload.clientSecret as string;
      })
      .then((secret) => {
        if (!controller.signal.aborted) setClientSecret(secret);
      })
      .catch((error: Error) => {
        if (!controller.signal.aborted) setCheckoutError(error.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsStartingCheckout(false);
      });

    return () => controller.abort();
  }, [checkoutItems, mounted]);

  const fetchClientSecret = useCallback(async () => {
    if (!clientSecret) throw new Error('Checkout is not ready.');
    return clientSecret;
  }, [clientSecret]);

  if (!mounted) return null;

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="font-serif text-3xl text-primary-dark mb-4">Your cart is empty</h1>
        <Link href="/products" className="text-primary hover:underline">Browse Products</Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 max-w-6xl py-10">
      <h1 className="font-serif text-3xl md:text-4xl font-bold text-primary-dark mb-2">Secure Checkout</h1>
      <p className="text-sm text-charcoal/60 mb-6">Your email, U.S. shipping address, tax, and payment details are securely collected by Stripe.</p>
      <div className="gold-divider w-32 mb-8" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <section className="lg:col-span-2 bg-white rounded-xl shadow-sm p-4 sm:p-6" aria-live="polite">
          {isStartingCheckout && (
            <div className="py-16 text-center text-charcoal/60">Loading secure checkout…</div>
          )}
          {checkoutError && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">
              {checkoutError} Please refresh the page or try again in a moment.
            </div>
          )}
          {clientSecret && (
            <EmbeddedCheckoutProvider stripe={stripePromise} options={{ fetchClientSecret }}>
              <EmbeddedCheckout />
            </EmbeddedCheckoutProvider>
          )}
        </section>

        <aside className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
            <h2 className="font-serif text-lg font-semibold text-primary-dark mb-4">Order Summary</h2>
            <div className="space-y-2 mb-4 max-h-48 overflow-y-auto">
              {items.map((item) => (
                <div key={item.id} className="flex gap-2 text-sm">
                  <img src={item.image} alt={item.title} className="w-10 h-10 object-cover rounded" />
                  <div className="flex-1 min-w-0">
                    <p className="line-clamp-1 text-xs">{item.title}</p>
                    <p className="text-charcoal/50 text-xs">Qty: {item.quantity}</p>
                  </div>
                  <p className="text-xs font-medium">{formatPrice(item.price * item.quantity)}</p>
                </div>
              ))}
            </div>
            <div className="space-y-1.5 text-sm border-t border-blush pt-3">
              <div className="flex justify-between"><span className="text-charcoal/70">Subtotal</span><span>{formatPrice(subtotal)}</span></div>
              <div className="flex justify-between"><span className="text-charcoal/70">Standard shipping</span><span>{standardShipping === 0 ? 'FREE' : formatPrice(standardShipping)}</span></div>
              <div className="flex justify-between"><span className="text-charcoal/70">Tax</span><span>Calculated by Stripe</span></div>
            </div>
            <div className="flex justify-between font-serif text-lg font-bold border-t border-blush pt-3 mt-3">
              <span>Before tax</span><span className="text-primary">{formatPrice(subtotal + standardShipping)}</span>
            </div>
            <p className="mt-4 flex gap-2 text-xs leading-relaxed text-charcoal/55"><Lock size={14} className="mt-0.5 shrink-0" />USD only. Standard, express, and overnight shipping are available in secure checkout; we ship only within the United States.</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
