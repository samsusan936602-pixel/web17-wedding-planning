'use client';

import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';
import { X, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '@/lib/context/CartContext';
import { formatPrice } from '@/lib/utils';
import WebPImage from '@/components/ui/WebPImage';

export default function CartDrawer() {
  const { items, isOpen, setIsOpen, removeItem, updateQuantity, subtotal, itemCount } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-charcoal/40 backdrop-blur-sm z-[60]"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', ease: 'easeOut', duration: 0.3 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-cream z-[70] flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-blush">
              <h2 className="font-serif text-xl font-semibold text-primary-dark flex items-center gap-2">
                <ShoppingBag size={20} /> Shopping Cart ({itemCount})
              </h2>
              <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-blush rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-5">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <ShoppingBag size={48} className="text-blush mb-4" />
                  <p className="text-charcoal/60 mb-4">Your cart is empty</p>
                  <Link
                    href="/products"
                    onClick={() => setIsOpen(false)}
                    className="px-6 py-2.5 bg-primary text-white rounded-full hover:bg-primary-dark transition-colors text-sm font-medium"
                  >
                    Browse Products
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-3 p-3 bg-white rounded-lg shadow-sm">
                      <Link href={`/products/${item.category || ''}/${item.slug}`} onClick={() => setIsOpen(false)} className="flex-shrink-0">
                        <WebPImage src={item.image} alt={item.title} className="w-16 h-16 object-cover rounded" />
                      </Link>
                      <div className="flex-1 min-w-0">
                        <Link href={`/products/${item.category || ''}/${item.slug}`} onClick={() => setIsOpen(false)} className="text-sm font-medium hover:text-primary line-clamp-2">
                          {item.title}
                        </Link>
                        <p className="text-sm text-primary font-semibold mt-1">{formatPrice(item.price)}</p>
                        {item.variants && (
                          <p className="text-xs text-charcoal/50">
                            {Object.entries(item.variants).map(([k, v]) => `${k}: ${v}`).join(', ')}
                          </p>
                        )}
                        <div className="flex items-center gap-2 mt-2">
                          <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-6 h-6 flex items-center justify-center border border-copper/30 rounded hover:bg-blush">
                            <Minus size={12} />
                          </button>
                          <span className="text-sm w-6 text-center">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-6 h-6 flex items-center justify-center border border-copper/30 rounded hover:bg-blush">
                            <Plus size={12} />
                          </button>
                          <button onClick={() => removeItem(item.id)} className="ml-auto text-xs text-charcoal/40 hover:text-primary">
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-blush p-5 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-charcoal/70">Subtotal</span>
                  <span className="font-semibold">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-charcoal/70">Shipping</span>
                  <span className="font-semibold">{subtotal >= 75 ? 'FREE' : formatPrice(5.99)}</span>
                </div>
                <div className="flex justify-between font-serif text-lg font-bold border-t border-blush pt-3">
                  <span>Total</span>
                  <span className="text-primary">{formatPrice(subtotal + (subtotal >= 75 ? 0 : 5.99))}</span>
                </div>
                <Link
                  href="/checkout"
                  onClick={() => setIsOpen(false)}
                  className="block w-full py-3 bg-primary text-white text-center rounded-full hover:bg-primary-dark transition-colors font-medium text-sm tracking-wide"
                >
                  Checkout
                </Link>
                <Link
                  href="/cart"
                  onClick={() => setIsOpen(false)}
                  className="block w-full py-2 text-center text-sm text-primary hover:text-primary-dark transition-colors"
                >
                  View Full Cart
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
