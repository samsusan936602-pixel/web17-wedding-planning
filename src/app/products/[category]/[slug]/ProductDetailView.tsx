'use client';

import { useState, useEffect, useRef } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ChevronRight, Star, ShoppingBag, Minus, Plus, Heart, Truck, Shield, RotateCcw } from 'lucide-react';
import { motion } from 'framer-motion';
import { getProductBySlug, getRelatedProducts } from '@/lib/data/products';
import { getCategoryBySlug } from '@/lib/categories';
import { useCart } from '@/lib/context/CartContext';
import { formatPrice } from '@/lib/utils';
import ProductCard from '@/components/product/ProductCard';
import ReviewSection from '@/components/product/ReviewSection';
import WebPImage from '@/components/ui/WebPImage';

export default function ProductDetailView() {
  const params = useParams();
  const slug = params.slug as string;
  const product = getProductBySlug(slug);
  const { addItem } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});
  const [animatedPrice, setAnimatedPrice] = useState(0);

  useEffect(() => {
    if (product) {
      const start = 0;
      const end = product.price;
      const duration = 800;
      const startTime = performance.now();
      const animate = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setAnimatedPrice(start + (end - start) * eased);
        if (progress < 1) requestAnimationFrame(animate);
      };
      requestAnimationFrame(animate);
      if (product.variants) {
        const initial: Record<string, string> = {};
        product.variants.forEach(v => { initial[v.name] = v.options[0]; });
        setSelectedVariants(initial);
      }
    }
  }, [slug]);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="font-serif text-3xl text-primary-dark mb-4">Product Not Found</h1>
        <Link href="/products" className="text-primary hover:underline">Browse All Products</Link>
      </div>
    );
  }

  const category = getCategoryBySlug(product.category);
  const related = getRelatedProducts(product, 4);

  return (
    <div className="container mx-auto px-4 max-w-7xl py-10">
      <nav className="flex items-center gap-2 text-sm text-charcoal/50 mb-8 flex-wrap">
        <Link href="/" className="hover:text-primary">Home</Link>
        <ChevronRight size={14} />
        <Link href="/products" className="hover:text-primary">Products</Link>
        <ChevronRight size={14} />
        <Link href={`/products/${product.category}`} className="hover:text-primary">{category?.name}</Link>
        <ChevronRight size={14} />
        <span className="text-primary line-clamp-1">{product.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Images */}
        <div>
          <motion.div
            key={selectedImage}
            initial={{ opacity: 0.5 }}
            animate={{ opacity: 1 }}
            className="aspect-square rounded-xl overflow-hidden bg-blush/20 shadow-md"
          >
            <WebPImage src={product.images[selectedImage]} alt={product.title} className="w-full h-full object-cover" eager />
          </motion.div>
          {product.images.length > 1 && (
            <div className="flex gap-3 mt-4">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${selectedImage === idx ? 'border-primary' : 'border-transparent hover:border-copper/40'}`}
                >
                  <WebPImage src={img} alt={`${product.title} ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className={i < Math.floor(product.rating) ? 'text-gold fill-gold' : 'text-blush'} />
              ))}
            </div>
            <span className="text-sm text-charcoal/50">{product.rating} ({product.reviews} reviews)</span>
          </div>

          <h1 className="font-serif text-3xl md:text-4xl font-bold text-primary-dark mb-4">{product.title}</h1>

          <div className="flex items-center gap-3 mb-6">
            <span className="text-3xl font-bold text-primary price-counter">{formatPrice(animatedPrice)}</span>
            {product.compareAtPrice && (
              <span className="text-lg text-charcoal/40 line-through">{formatPrice(product.compareAtPrice)}</span>
            )}
            {product.compareAtPrice && (
              <span className="px-2 py-1 bg-gold/20 text-gold text-xs rounded-full font-medium">
                Save {formatPrice(product.compareAtPrice - product.price)}
              </span>
            )}
          </div>

          <p className="text-charcoal/70 leading-relaxed mb-6">{product.description}</p>

          {/* Variants */}
          {product.variants && product.variants.map(variant => (
            <div key={variant.name} className="mb-4">
              <label className="block text-sm font-medium text-charcoal mb-2">{variant.name}</label>
              <div className="flex flex-wrap gap-2">
                {variant.options.map(opt => (
                  <button
                    key={opt}
                    onClick={() => setSelectedVariants({ ...selectedVariants, [variant.name]: opt })}
                    className={`px-4 py-2 border rounded-lg text-sm transition-all ${selectedVariants[variant.name] === opt ? 'border-primary bg-primary/5 text-primary' : 'border-copper/30 hover:border-primary'}`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ))}

          {/* Quantity */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-charcoal mb-2">Quantity</label>
            <div className="flex items-center gap-3">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-10 h-10 border border-copper/30 rounded-lg flex items-center justify-center hover:bg-blush">
                <Minus size={16} />
              </button>
              <span className="w-12 text-center font-medium">{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} className="w-10 h-10 border border-copper/30 rounded-lg flex items-center justify-center hover:bg-blush">
                <Plus size={16} />
              </button>
              {product.stock < 10 && (
                <span className="text-sm text-primary">Only {product.stock} left in stock</span>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 mb-8">
            <button
              onClick={() => addItem(product, quantity, selectedVariants)}
              className="flex-1 py-3.5 bg-primary text-white rounded-full hover:bg-primary-dark transition-colors font-medium text-sm flex items-center justify-center gap-2"
            >
              <ShoppingBag size={18} /> Add to Cart
            </button>
            <button
              onClick={() => { addItem(product, quantity, selectedVariants); window.location.href = '/checkout'; }}
              className="flex-1 py-3.5 bg-charcoal text-white rounded-full hover:bg-charcoal-light transition-colors font-medium text-sm"
            >
              Buy Now
            </button>
            <button className="w-12 h-12 border border-copper/30 rounded-full flex items-center justify-center hover:bg-blush transition-colors" aria-label="Add to wishlist">
              <Heart size={18} />
            </button>
          </div>

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-4 p-4 bg-blush/20 rounded-xl">
            <div className="text-center">
              <Truck size={24} className="mx-auto text-primary mb-1" />
              <p className="text-xs text-charcoal/70">Free Shipping<br />Over $75</p>
            </div>
            <div className="text-center">
              <RotateCcw size={24} className="mx-auto text-primary mb-1" />
              <p className="text-xs text-charcoal/70">7-Day<br />Easy Returns</p>
            </div>
            <div className="text-center">
              <Shield size={24} className="mx-auto text-primary mb-1" />
              <p className="text-xs text-charcoal/70">Secure<br />Checkout</p>
            </div>
          </div>

          {/* Specs */}
          {product.specs && (
            <div className="mt-6">
              <h3 className="font-serif text-lg font-semibold text-primary-dark mb-3">Specifications</h3>
              <dl className="space-y-1.5">
                {Object.entries(product.specs).map(([key, value]) => (
                  <div key={key} className="flex justify-between text-sm border-b border-blush pb-1.5">
                    <dt className="text-charcoal/60">{key}</dt>
                    <dd className="font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      </div>

      {/* Reviews */}
      <ReviewSection product={product} />

      {/* Related products */}
      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-primary-dark text-center mb-3">You May Also Love</h2>
          <div className="gold-divider w-32 mx-auto mb-10" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}
