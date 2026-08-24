'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import PetalCanvas from '@/components/ui/PetalCanvas';
import WebPImage from '@/components/ui/WebPImage';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <WebPImage src="/images/hero-bg.jpg" alt="" className="w-full h-full object-cover" eager />
        <div className="absolute inset-0 bg-gradient-to-br from-cream/90 via-blush/40 to-cream/90" />
      </div>
      <PetalCanvas />

      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blush/30 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="container mx-auto px-4 max-w-4xl text-center relative" style={{ zIndex: 2 }}>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-sm md:text-base tracking-[0.3em] uppercase text-copper mb-6 font-medium"
        >
          Dustin Velora Wedding Collection
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-primary-dark leading-tight mb-6"
        >
          Beautiful Details
          <br />
          <span className="gradient-text">For Your Perfect</span>
          <br />
          Wedding
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-base md:text-lg text-charcoal/70 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          From planner books to ceremony essentials, discover thoughtfully crafted wedding details
          that make your special day truly unforgettable.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/products"
            className="group inline-flex items-center gap-2 px-8 py-3.5 bg-primary text-white rounded-full hover:bg-primary-dark transition-all duration-300 shadow-lg hover:shadow-xl text-sm font-medium tracking-wide"
          >
            Shop The Collection
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 px-8 py-3.5 border border-primary/30 text-primary-dark rounded-full hover:bg-blush transition-all duration-300 text-sm font-medium tracking-wide"
          >
            Our Story
          </Link>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-[-60px] left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-copper/40 rounded-full flex items-start justify-center p-1.5">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-copper rounded-full"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
