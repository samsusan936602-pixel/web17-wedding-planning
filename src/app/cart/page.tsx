'use client';

import Link from 'next/link';
import { Minus, Plus, X, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '@/lib/context/CartContext';
import { formatPrice, calculateShipping } from '@/lib/utils';
import { useState } from 'react';
import WebPImage from '@/components/ui/WebPImage';

export default function CartPage() {
  const { items, removeItem, updateQuantity, subtotal, clearCart } = useCart();
  const [couponCode, setCouponCode] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponError, setCouponError] = useState('');

  const shipping = calculateShipping(subtotal);
  const discount = couponApplied ? subtotal * 0.1 : 0;
  const total = subtotal + shipping - discount;

  const applyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponCode.toUpperCase() === 'WEDDING10') {
      setCouponApplied(true);
      setCouponError('');
    } else {
      setCouponError('Invalid coupon code');
      setCouponApplied(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <ShoppingBag size={64} className="mx-auto text-blush mb-6" />
        <h1 className="font-serif text-3xl font-bold text-primary-dark mb-3">Your Cart is Empty</h1>
        <p className="text-charcoal/60 mb-8">Looks like you haven't added anything yet.</p>
        <Link href="/products" className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-white rounded-full hover:bg-primary-dark transition-colors">
          Start Shopping <ArrowRight size={16} />
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 max-w-6xl py-10">
      <h1 className="font-serif text-3xl md:text-4xl font-bold text-primary-dark mb-2">Shopping Cart</h1>
      <div className="gold-divider w-32 mb-8" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            {items.map(item => (
              <div key={item.id} className="flex gap-4 p-4 border-b border-blush last:border-b-0">
                <Link href={`/products/${item.category || ''}/${item.slug}`} className="flex-shrink-0">
                  <WebPImage src={item.image} alt={item.title} className="w-24 h-24 object-cover rounded-lg" />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link href={`/products/${item.category || ''}/${item.slug}`} className="font-serif text-sm font-semibold hover:text-primary line-clamp-2">
                    {item.title}
                  </Link>
                  {item.variants && (
                    <p className="text-xs text-charcoal/50 mt-1">
                      {Object.entries(item.variants).map(([k, v]) => `${k}: ${v}`).join(' / ')}
                    </p>
                  )}
                  <p className="text-primary font-bold mt-1">{formatPrice(item.price)}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <div className="flex items-center border border-copper/30 rounded">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-7 h-7 flex items-center justify-center hover:bg-blush">
                        <Minus size={12} />
                      </button>
                      <span className="w-8 text-center text-sm">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-7 h-7 flex items-center justify-center hover:bg-blush">
                        <Plus size={12} />
                      </button>
                    </div>
                    <button onClick={() => removeItem(item.id)} className="text-sm text-charcoal/40 hover:text-primary flex items-center gap-1">
                      <X size={14} /> Remove
                    </button>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-serif text-lg font-bold text-charcoal">{formatPrice(item.price * item.quantity)}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-4">
            <Link href="/products" className="text-sm text-primary hover:underline">Continue Shopping</Link>
            <button onClick={clearCart} className="text-sm text-charcoal/50 hover:text-primary">Clear Cart</button>
          </div>
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
            <h2 className="font-serif text-xl font-semibold text-primary-dark mb-4">Order Summary</h2>

            <form onSubmit={applyCoupon} className="mb-4">
              <label className="text-sm text-charcoal/60 mb-1 block">Promo Code</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={couponCode}
                  onChange={e => setCouponCode(e.target.value)}
                  placeholder="WEDDING10"
                  className="flex-1 px-3 py-2 border border-copper/30 rounded-lg text-sm"
                />
                <button type="submit" className="px-4 py-2 bg-charcoal text-white rounded-lg text-sm hover:bg-charcoal-light">Apply</button>
              </div>
              {couponError && <p className="text-xs text-primary mt-1">{couponError}</p>}
              {couponApplied && <p className="text-xs text-sage mt-1">10% discount applied!</p>}
            </form>

            <div className="space-y-2 text-sm border-t border-blush pt-4">
              <div className="flex justify-between"><span className="text-charcoal/70">Subtotal</span><span className="font-medium">{formatPrice(subtotal)}</span></div>
              {discount > 0 && <div className="flex justify-between text-sage"><span>Discount (10%)</span><span>-{formatPrice(discount)}</span></div>}
              <div className="flex justify-between"><span className="text-charcoal/70">Shipping</span><span className="font-medium">{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span></div>
              <div className="flex justify-between"><span className="text-charcoal/70">Tax (CO 2.9%)</span><span className="font-medium">{formatPrice(subtotal * 0.029)}</span></div>
            </div>

            <div className="flex justify-between font-serif text-lg font-bold border-t border-blush pt-4 mt-4">
              <span>Total</span>
              <span className="text-primary">{formatPrice(total + subtotal * 0.029)}</span>
            </div>

            <Link href="/checkout" className="block w-full py-3.5 bg-primary text-white text-center rounded-full hover:bg-primary-dark transition-colors font-medium text-sm mt-6">
              Proceed to Checkout
            </Link>
            <p className="text-xs text-charcoal/40 text-center mt-3">Secure checkout · 7-day returns</p>
          </div>
        </div>
      </div>
    </div>
  );
}
