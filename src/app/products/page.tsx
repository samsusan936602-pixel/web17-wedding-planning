'use client';

import { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import ProductCard from '@/components/product/ProductCard';
import { getAllProducts } from '@/lib/data/products';
import { CATEGORIES } from '@/lib/categories';

function ProductsContent() {
  const allProducts = getAllProducts();
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get('search') || '';
  const [sortBy, setSortBy] = useState<'newest' | 'price-asc' | 'price-desc' | 'rating'>('newest');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filtered = useMemo(() => {
    let result = allProducts;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    }
    if (selectedCategory !== 'all') {
      result = result.filter(p => p.category === selectedCategory);
    }
    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);
    switch (sortBy) {
      case 'price-asc': result = [...result].sort((a, b) => a.price - b.price); break;
      case 'price-desc': result = [...result].sort((a, b) => b.price - a.price); break;
      case 'rating': result = [...result].sort((a, b) => b.rating - a.rating); break;
    }
    return result;
  }, [allProducts, searchQuery, selectedCategory, priceRange, sortBy]);

  return (
    <div className="container mx-auto px-4 max-w-7xl py-10">
      <nav className="flex items-center gap-2 text-sm text-charcoal/50 mb-8">
        <Link href="/" className="hover:text-primary">Home</Link>
        <ChevronRight size={14} />
        <span className="text-primary">All Products</span>
      </nav>

      <div className="mb-10 text-center">
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary-dark mb-3">All Products</h1>
        <div className="gold-divider w-32 mx-auto" />
        <p className="text-charcoal/60 mt-4 max-w-2xl mx-auto">
          Discover our complete collection of wedding planning essentials.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="lg:w-64 flex-shrink-0">
          <div className="sticky top-24 space-y-6">
            <div>
              <h3 className="font-serif text-lg font-semibold text-primary-dark mb-3">Categories</h3>
              <div className="space-y-1">
                <button onClick={() => setSelectedCategory('all')} className={`block w-full text-left px-3 py-1.5 rounded text-sm transition-colors ${selectedCategory === 'all' ? 'bg-primary text-white' : 'hover:bg-blush'}`}>
                  All Categories ({allProducts.length})
                </button>
                {CATEGORIES.map(cat => {
                  const count = allProducts.filter(p => p.category === cat.slug).length;
                  return (
                    <button key={cat.slug} onClick={() => setSelectedCategory(cat.slug)} className={`block w-full text-left px-3 py-1.5 rounded text-sm transition-colors ${selectedCategory === cat.slug ? 'bg-primary text-white' : 'hover:bg-blush'}`}>
                      {cat.name} ({count})
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="font-serif text-lg font-semibold text-primary-dark mb-3">Price Range</h3>
              <div className="flex items-center gap-2">
                <input type="number" value={priceRange[0]} onChange={e => setPriceRange([+e.target.value, priceRange[1]])} className="w-full px-3 py-1.5 border border-copper/30 rounded text-sm" min="0" />
                <span>-</span>
                <input type="number" value={priceRange[1]} onChange={e => setPriceRange([priceRange[0], +e.target.value])} className="w-full px-3 py-1.5 border border-copper/30 rounded text-sm" min="0" />
              </div>
            </div>
          </div>
        </aside>

        <div className="flex-1">
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-charcoal/60">{filtered.length} products</p>
            <select value={sortBy} onChange={e => setSortBy(e.target.value as typeof sortBy)} className="px-4 py-2 border border-copper/30 rounded-lg text-sm focus:outline-none focus:border-primary bg-white">
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-charcoal/50 text-lg">No products found matching your criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {filtered.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="container mx-auto px-4 py-20 text-center text-charcoal/50">Loading products...</div>}>
      <ProductsContent />
    </Suspense>
  );
}
