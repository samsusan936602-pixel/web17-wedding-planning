'use client';

import { useState, useMemo } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import ProductCard from '@/components/product/ProductCard';
import { getProductsByCategory } from '@/lib/data/products';
import { getCategoryBySlug } from '@/lib/categories';

export default function CategoryView() {
  const params = useParams();
  const categorySlug = params.category as string;
  const category = getCategoryBySlug(categorySlug);
  const allProducts = getProductsByCategory(categorySlug);
  const [sortBy, setSortBy] = useState<'newest' | 'price-asc' | 'price-desc' | 'rating'>('newest');

  const sorted = useMemo(() => {
    switch (sortBy) {
      case 'price-asc': return [...allProducts].sort((a, b) => a.price - b.price);
      case 'price-desc': return [...allProducts].sort((a, b) => b.price - a.price);
      case 'rating': return [...allProducts].sort((a, b) => b.rating - a.rating);
      default: return allProducts;
    }
  }, [allProducts, sortBy]);

  if (!category) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="font-serif text-3xl text-primary-dark mb-4">Category Not Found</h1>
        <Link href="/products" className="text-primary hover:underline">Browse All Products</Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 max-w-7xl py-10">
      <nav className="flex items-center gap-2 text-sm text-charcoal/50 mb-8">
        <Link href="/" className="hover:text-primary">Home</Link>
        <ChevronRight size={14} />
        <Link href="/products" className="hover:text-primary">Products</Link>
        <ChevronRight size={14} />
        <span className="text-primary">{category.name}</span>
      </nav>

      <div className="mb-10 text-center">
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary-dark mb-3">{category.name}</h1>
        <div className="gold-divider w-32 mx-auto" />
        <p className="text-charcoal/60 mt-4 max-w-2xl mx-auto">{category.description}</p>
      </div>

      <div className="flex items-center justify-between mb-6">
        <p className="text-sm text-charcoal/60">{sorted.length} products</p>
        <select value={sortBy} onChange={e => setSortBy(e.target.value as typeof sortBy)} className="px-4 py-2 border border-copper/30 rounded-lg text-sm focus:outline-none focus:border-primary bg-white">
          <option value="newest">Newest</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      {sorted.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-charcoal/50 text-lg">No products in this category yet.</p>
          <Link href="/products" className="inline-block mt-4 px-6 py-2 bg-primary text-white rounded-full hover:bg-primary-dark">Browse All</Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {sorted.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
