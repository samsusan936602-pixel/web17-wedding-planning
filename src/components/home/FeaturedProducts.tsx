'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Star, ShoppingBag } from 'lucide-react';
import type { Product } from '@/lib/types';
import { formatPrice } from '@/lib/utils';
import { useCart } from '@/lib/context/CartContext';
import WebPImage from '@/components/ui/WebPImage';

export default function FeaturedProducts({ products }: { products: Product[] }) {
  const { addItem } = useCart();
  const featured = products.slice(0, 8);

  return (
    <section className="py-20 bg-gradient-to-b from-cream to-blush/20">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm tracking-[0.2em] uppercase text-copper mb-3"
          >
            Handpicked For You
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl md:text-5xl font-bold text-primary-dark"
          >
            Featured Favorites
          </motion.h2>
          <div className="gold-divider w-32 mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="shimmer-card card-lift bg-white rounded-xl overflow-hidden shadow-sm"
            >
              <Link href={`/products/${product.category}/${product.slug}`}>
                <div className="relative aspect-square overflow-hidden bg-blush/30">
                  <WebPImage
                    src={product.images[0]}
                    alt={product.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                  {product.compareAtPrice && (
                    <span className="absolute top-3 left-3 bg-gold text-white text-xs px-2 py-1 rounded-full font-medium">
                      Sale
                    </span>
                  )}
                  {product.featured && (
                    <span className="absolute top-3 right-3 bg-primary text-white text-xs px-2 py-1 rounded-full font-medium">
                      Featured
                    </span>
                  )}
                </div>
              </Link>
              <div className="p-4">
                <div className="flex items-center gap-1 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={12}
                      className={i < Math.floor(product.rating) ? 'text-gold fill-gold' : 'text-blush'}
                    />
                  ))}
                  <span className="text-xs text-charcoal/50 ml-1">({product.reviews})</span>
                </div>
                <Link href={`/products/${product.category}/${product.slug}`}>
                  <h3 className="font-serif text-sm font-semibold text-charcoal hover:text-primary transition-colors line-clamp-2 mb-2">
                    {product.title}
                  </h3>
                </Link>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-primary font-bold text-base">{formatPrice(product.price)}</span>
                    {product.compareAtPrice && (
                      <span className="text-xs text-charcoal/40 line-through">{formatPrice(product.compareAtPrice)}</span>
                    )}
                  </div>
                  <button
                    onClick={() => addItem(product, 1)}
                    className="w-8 h-8 rounded-full bg-primary/10 hover:bg-primary text-primary hover:text-white flex items-center justify-center transition-all duration-300"
                    aria-label="Add to cart"
                  >
                    <ShoppingBag size={14} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-8 py-3 border border-primary/30 text-primary-dark rounded-full hover:bg-primary hover:text-white transition-all duration-300 text-sm font-medium"
          >
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
}
