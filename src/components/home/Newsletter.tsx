'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Check } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      // API-ready: POST /api/newsletter/subscribe
      setSubmitted(true);
    }
  };

  return (
    <section className="py-20 bg-blush/30">
      <div className="container mx-auto px-4 max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
            <Mail size={28} className="text-primary" />
          </div>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-dark mb-4">
            Join Our Wedding Community
          </h2>
          <p className="text-charcoal/70 mb-8 max-w-xl mx-auto">
            Subscribe for wedding tips, exclusive offers, and early access to new collections.
            Plus, get 15% off your first order!
          </p>

          {submitted ? (
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-sage/20 text-sage-dark rounded-full animate-fade-in">
              <Check size={20} />
              <span className="font-medium">Thank you for subscribing! Check your email for 15% off.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                className="flex-1 px-5 py-3 border border-copper/30 rounded-full focus:outline-none focus:border-primary bg-white/80 text-sm"
              />
              <button
                type="submit"
                className="px-8 py-3 bg-primary text-white rounded-full hover:bg-primary-dark transition-colors text-sm font-medium whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          )}
          <p className="text-xs text-charcoal/40 mt-4">
            By subscribing, you agree to our Privacy Policy and consent to receive updates.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
