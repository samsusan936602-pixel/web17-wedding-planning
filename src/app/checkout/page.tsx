'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Check, ChevronRight, Lock } from 'lucide-react';
import { useCart } from '@/lib/context/CartContext';
import { useAuth } from '@/lib/context/AuthContext';
import { formatPrice, calculateShipping } from '@/lib/utils';
import { PaymentLogo, PaymentMark } from '@/components/ui/PaymentIcons';
import {
  PAYMENT_METHODS,
  getPaymentMethodLabel,
  type PaymentMethodId,
} from '@/components/ui/paymentBrands';
import WebPImage from '@/components/ui/WebPImage';

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const { isAuthenticated, user } = useAuth();
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>('card');
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderId, setOrderId] = useState('');

  const [form, setForm] = useState({
    firstName: user?.name || '',
    lastName: '',
    email: user?.email || '',
    phone: '',
    address: '',
    apartment: '',
    city: '',
    state: 'CO',
    zipCode: '',
    country: 'United States',
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: '',
  });

  const shipping = calculateShipping(subtotal);
  const tax = subtotal * 0.029;
  const total = subtotal + shipping + tax;

  const updateForm = (key: string, value: string) => setForm({ ...form, [key]: value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // API-ready: POST /api/checkout
    const id = 'EG-' + Date.now().toString(36).toUpperCase();
    setOrderId(id);
    setOrderComplete(true);
    clearCart();
  };

  if (orderComplete) {
    return (
      <div className="container mx-auto px-4 py-20 text-center max-w-2xl">
        <div className="w-20 h-20 rounded-full bg-sage/20 flex items-center justify-center mx-auto mb-6">
          <Check size={40} className="text-sage" />
        </div>
        <h1 className="font-serif text-4xl font-bold text-primary-dark mb-3">Order Confirmed!</h1>
        <p className="text-charcoal/70 mb-2">Thank you for your purchase. Your order number is:</p>
        <p className="font-serif text-2xl font-bold text-primary mb-6">{orderId}</p>
        <p className="text-charcoal/60 mb-8">A confirmation email has been sent to {form.email}. We'll notify you when your order ships.</p>
        <div className="flex gap-4 justify-center">
          <Link href="/products" className="px-8 py-3 bg-primary text-white rounded-full hover:bg-primary-dark transition-colors text-sm font-medium">Continue Shopping</Link>
          {isAuthenticated && <Link href="/account" className="px-8 py-3 border border-primary/30 text-primary rounded-full hover:bg-blush transition-colors text-sm font-medium">View Orders</Link>}
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="font-serif text-3xl text-primary-dark mb-4">Your Cart is Empty</h1>
        <Link href="/products" className="text-primary hover:underline">Browse Products</Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 max-w-6xl py-10">
      <h1 className="font-serif text-3xl md:text-4xl font-bold text-primary-dark mb-2">Checkout</h1>
      <div className="gold-divider w-32 mb-8" />

      {/* Steps */}
      <div className="flex items-center gap-2 mb-8 text-sm">
        {['Shipping', 'Payment', 'Review'].map((label, idx) => (
          <div key={label} className="flex items-center gap-2">
            <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium ${step > idx + 1 ? 'bg-sage text-white' : step === idx + 1 ? 'bg-primary text-white' : 'bg-blush text-charcoal/50'}`}>
              {step > idx + 1 ? <Check size={14} /> : idx + 1}
            </div>
            <span className={step === idx + 1 ? 'text-primary font-medium' : 'text-charcoal/50'}>{label}</span>
            {idx < 2 && <ChevronRight size={14} className="text-charcoal/30" />}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {/* Step 1: Shipping */}
          {step === 1 && (
            <div className="bg-white rounded-xl shadow-sm p-6 space-y-4">
              <h2 className="font-serif text-xl font-semibold text-primary-dark">Shipping Information</h2>
              {!isAuthenticated && (
                <p className="text-sm text-charcoal/60 bg-blush/30 p-3 rounded">
                  Have an account? <Link href="/login" className="text-primary underline">Login</Link> for faster checkout.
                </p>
              )}
              <div className="grid grid-cols-2 gap-4">
                <input required placeholder="First Name" value={form.firstName} onChange={e => updateForm('firstName', e.target.value)} className="px-4 py-2.5 border border-copper/30 rounded-lg text-sm" />
                <input required placeholder="Last Name" value={form.lastName} onChange={e => updateForm('lastName', e.target.value)} className="px-4 py-2.5 border border-copper/30 rounded-lg text-sm" />
              </div>
              <input required type="email" placeholder="Email Address" value={form.email} onChange={e => updateForm('email', e.target.value)} className="w-full px-4 py-2.5 border border-copper/30 rounded-lg text-sm" />
              <input required type="tel" placeholder="Phone Number" value={form.phone} onChange={e => updateForm('phone', e.target.value)} className="w-full px-4 py-2.5 border border-copper/30 rounded-lg text-sm" />
              <input required placeholder="Street Address" value={form.address} onChange={e => updateForm('address', e.target.value)} className="w-full px-4 py-2.5 border border-copper/30 rounded-lg text-sm" />
              <input placeholder="Apartment, suite, etc. (optional)" value={form.apartment} onChange={e => updateForm('apartment', e.target.value)} className="w-full px-4 py-2.5 border border-copper/30 rounded-lg text-sm" />
              <div className="grid grid-cols-3 gap-4">
                <input required placeholder="City" value={form.city} onChange={e => updateForm('city', e.target.value)} className="px-4 py-2.5 border border-copper/30 rounded-lg text-sm" />
                <input required placeholder="State" value={form.state} onChange={e => updateForm('state', e.target.value)} className="px-4 py-2.5 border border-copper/30 rounded-lg text-sm" />
                <input required placeholder="ZIP Code" value={form.zipCode} onChange={e => updateForm('zipCode', e.target.value)} className="px-4 py-2.5 border border-copper/30 rounded-lg text-sm" />
              </div>
              <button type="button" onClick={() => setStep(2)} className="w-full py-3 bg-primary text-white rounded-full hover:bg-primary-dark transition-colors text-sm font-medium">
                Continue to Payment
              </button>
            </div>
          )}

          {/* Step 2: Payment */}
          {step === 2 && (
            <div className="bg-white rounded-xl shadow-sm p-6 space-y-4">
              <h2 className="font-serif text-xl font-semibold text-primary-dark">Payment Method</h2>
              <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
                {PAYMENT_METHODS.map(method => (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setPaymentMethod(method.id)}
                    aria-pressed={paymentMethod === method.id}
                    className={`flex min-h-[78px] flex-col items-center justify-center gap-2 rounded-lg border-2 p-3 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${paymentMethod === method.id ? 'border-primary bg-primary/5' : 'border-copper/20 hover:border-copper/40'}`}
                  >
                    {method.id === 'card' ? (
                      <span className="inline-flex h-7 items-center justify-center gap-1 rounded-md border border-charcoal/10 bg-[#FFFDF9] px-1.5" aria-hidden="true">
                        <PaymentLogo brand="visa" decorative className="h-3.5 w-6" />
                        <PaymentLogo brand="mastercard" decorative className="h-4 w-5" />
                        <PaymentLogo brand="amex" decorative className="h-4 w-5" />
                      </span>
                    ) : (
                      <PaymentMark brand={method.id} decorative />
                    )}
                    <span className="text-xs font-medium">{method.label}</span>
                  </button>
                ))}
              </div>

              {paymentMethod === 'card' && (
                <div className="space-y-4 pt-4">
                  <div className="flex flex-wrap gap-2" aria-label="Accepted credit cards">
                    <PaymentMark brand="visa" />
                    <PaymentMark brand="mastercard" />
                    <PaymentMark brand="amex" />
                  </div>
                  <input required placeholder="Card Number" value={form.cardNumber} onChange={e => updateForm('cardNumber', e.target.value)} className="w-full px-4 py-2.5 border border-copper/30 rounded-lg text-sm" />
                  <input required placeholder="Name on Card" value={form.cardName} onChange={e => updateForm('cardName', e.target.value)} className="w-full px-4 py-2.5 border border-copper/30 rounded-lg text-sm" />
                  <div className="grid grid-cols-2 gap-4">
                    <input required placeholder="MM/YY" value={form.expiry} onChange={e => updateForm('expiry', e.target.value)} className="px-4 py-2.5 border border-copper/30 rounded-lg text-sm" />
                    <input required placeholder="CVV" value={form.cvv} onChange={e => updateForm('cvv', e.target.value)} className="px-4 py-2.5 border border-copper/30 rounded-lg text-sm" />
                  </div>
                </div>
              )}
              {paymentMethod !== 'card' && (
                <p className="rounded bg-blush/20 p-4 text-sm text-charcoal/60">You'll be redirected to {getPaymentMethodLabel(paymentMethod)} to complete your purchase securely.</p>
              )}

              <div className="flex gap-3">
                <button type="button" onClick={() => setStep(1)} className="px-6 py-3 border border-copper/30 rounded-full text-sm font-medium hover:bg-blush">Back</button>
                <button type="button" onClick={() => setStep(3)} className="flex-1 py-3 bg-primary text-white rounded-full hover:bg-primary-dark transition-colors text-sm font-medium">Review Order</button>
              </div>
            </div>
          )}

          {/* Step 3: Review */}
          {step === 3 && (
            <div className="bg-white rounded-xl shadow-sm p-6 space-y-6">
              <h2 className="font-serif text-xl font-semibold text-primary-dark">Review Your Order</h2>

              <div>
                <h3 className="text-sm font-semibold text-charcoal mb-2">Shipping To:</h3>
                <p className="text-sm text-charcoal/70">{form.firstName} {form.lastName}<br />{form.address} {form.apartment}<br />{form.city}, {form.state} {form.zipCode}<br />{form.country}</p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-charcoal mb-2">Payment Method:</h3>
                <p className="text-sm text-charcoal/70">{getPaymentMethodLabel(paymentMethod)}</p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-charcoal mb-2">Items:</h3>
                <div className="space-y-2">
                  {items.map(item => (
                    <div key={item.id} className="flex gap-3 items-center">
                      <WebPImage src={item.image} alt={item.title} className="w-12 h-12 object-cover rounded" />
                      <div className="flex-1 text-sm">
                        <p className="font-medium line-clamp-1">{item.title}</p>
                        <p className="text-charcoal/50">Qty: {item.quantity}</p>
                      </div>
                      <p className="font-medium text-sm">{formatPrice(item.price * item.quantity)}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <button type="button" onClick={() => setStep(2)} className="px-6 py-3 border border-copper/30 rounded-full text-sm font-medium hover:bg-blush">Back</button>
                <button type="submit" className="flex-1 py-3 bg-primary text-white rounded-full hover:bg-primary-dark transition-colors text-sm font-medium flex items-center justify-center gap-2">
                  <Lock size={16} /> Place Order ({formatPrice(total)})
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
            <h2 className="font-serif text-lg font-semibold text-primary-dark mb-4">Order Summary</h2>
            <div className="space-y-2 mb-4 max-h-48 overflow-y-auto">
              {items.map(item => (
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
              <div className="flex justify-between"><span className="text-charcoal/70">Shipping</span><span>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span></div>
              <div className="flex justify-between"><span className="text-charcoal/70">Tax</span><span>{formatPrice(tax)}</span></div>
            </div>
            <div className="flex justify-between font-serif text-lg font-bold border-t border-blush pt-3 mt-3">
              <span>Total</span><span className="text-primary">{formatPrice(total)}</span>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
