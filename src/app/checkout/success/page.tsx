'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { Check } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { useCart } from '@/lib/context/CartContext';

function CheckoutSuccessContent() {
  const searchParams = useSearchParams();
  const { clearCart } = useCart();
  const [status, setStatus] = useState<'loading' | 'paid' | 'pending' | 'error'>('loading');
  const sessionId = searchParams.get('session_id');

  useEffect(() => {
    if (!sessionId) {
      setStatus('error');
      return;
    }

    fetch(`/api/checkout/session/${encodeURIComponent(sessionId)}`)
      .then(async (response) => {
        if (!response.ok) throw new Error('Session not found');
        return response.json();
      })
      .then((session) => {
        if (session.paymentStatus === 'paid' || session.paymentStatus === 'no_payment_required') {
          clearCart();
          setStatus('paid');
        } else {
          setStatus('pending');
        }
      })
      .catch(() => setStatus('error'));
  }, [clearCart, sessionId]);

  if (status === 'loading') return <div className="container mx-auto px-4 py-20 text-center text-charcoal/60">Confirming your payment…</div>;

  if (status === 'paid') {
    return (
      <div className="container mx-auto px-4 py-20 text-center max-w-2xl">
        <div className="w-20 h-20 rounded-full bg-sage/20 flex items-center justify-center mx-auto mb-6"><Check size={40} className="text-sage" /></div>
        <h1 className="font-serif text-4xl font-bold text-primary-dark mb-3">Order Confirmed!</h1>
        <p className="text-charcoal/70 mb-8">Thank you for your purchase. We have received your order and will email you when it ships.</p>
        <Link href="/products" className="inline-flex px-8 py-3 bg-primary text-white rounded-full hover:bg-primary-dark transition-colors text-sm font-medium">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-20 text-center max-w-2xl">
      <h1 className="font-serif text-3xl font-bold text-primary-dark mb-3">Payment processing</h1>
      <p className="text-charcoal/70 mb-8">Your payment is still being confirmed. Please check your email or contact support if you need help.</p>
      <Link href="/contact" className="text-primary hover:underline">Contact support</Link>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return <Suspense fallback={<div className="container mx-auto px-4 py-20 text-center text-charcoal/60">Loading order status…</div>}><CheckoutSuccessContent /></Suspense>;
}
