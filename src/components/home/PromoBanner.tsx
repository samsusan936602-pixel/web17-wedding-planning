'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { useRef } from 'react';
import WebPImage from '@/components/ui/WebPImage';

export default function PromoBanner() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      <motion.div
        style={{ y }}
        className="absolute inset-0 bg-cover bg-center"
      >
        <WebPImage src="/images/promo-bg.jpg" alt="" className="w-full h-full object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/80 via-primary/70 to-primary-dark/80" />
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'url(/images/pattern-floral.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }} />

      <div className="container mx-auto px-4 max-w-4xl text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-sm tracking-[0.3em] uppercase text-gold mb-4">Limited Time Offer</p>
          <h2 className="font-serif text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Your Dream Wedding
            <br />
            Starts Here
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Enjoy 15% off your first order when you sign up for our newsletter.
            Plus, get free shipping on all orders over $75.
          </p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-10 py-4 bg-white text-primary-dark rounded-full hover:bg-gold hover:text-white transition-all duration-300 shadow-xl text-sm font-semibold tracking-wide"
          >
            Shop Now &amp; Save
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
