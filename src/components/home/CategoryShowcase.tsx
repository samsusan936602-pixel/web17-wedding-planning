'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { CATEGORIES } from '@/lib/categories';
import { getProductsByCategory } from '@/lib/data/products';
import WebPImage from '@/components/ui/WebPImage';

export default function CategoryShowcase() {
  // Use real product images from each category
  const categoryImages = CATEGORIES.map((cat) => {
    const products = getProductsByCategory(cat.slug);
    // Pick a representative image (3rd product for variety)
    const img = products.length > 2 ? products[2].images[0] : products[0]?.images[0] || cat.image;
    return { ...cat, displayImage: img };
  });

  return (
    <section className="py-20 bg-cream">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm tracking-[0.2em] uppercase text-copper mb-3"
          >
            Explore Our Collection
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl md:text-5xl font-bold text-primary-dark"
          >
            Shop by Category
          </motion.h2>
          <div className="gold-divider w-32 mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {categoryImages.map((cat, idx) => (
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
            >
              <Link href={`/products/${cat.slug}`} className="group block">
                <div className="relative aspect-[3/4] rounded-lg overflow-hidden bg-blush card-lift">
                  <WebPImage src={cat.displayImage} alt={cat.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/70 via-primary/20 to-transparent" />
                  <div className="absolute inset-0 flex flex-col items-center justify-end p-6 text-center">
                    <h3 className="font-serif text-lg font-semibold text-white mb-2 group-hover:text-gold transition-colors drop-shadow-lg">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-white/80 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {cat.description}
                    </p>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-gold transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
