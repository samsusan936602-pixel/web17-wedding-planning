'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, Menu, X, Search, User, Heart } from 'lucide-react';
import { useCart } from '@/lib/context/CartContext';
import { useAuth } from '@/lib/context/AuthContext';
import { CATEGORIES } from '@/lib/categories';

export default function Navbar() {
  const pathname = usePathname();
  const { itemCount, setIsOpen } = useCart();
  const { isAuthenticated, user } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <>
      {/* Announcement bar */}
      <div className="bg-primary text-white text-center py-2 text-xs tracking-wider">
        Free Shipping on Orders Over $75 — Crafted with Love for Your Special Day
      </div>

      <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'glass shadow-md py-2' : 'bg-cream py-4'}`}>
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex items-center justify-between">
            {/* Mobile menu toggle */}
            <button
              className="lg:hidden text-charcoal"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Logo */}
            <Link href="/" className="flex-1 lg:flex-none text-center lg:text-left">
              <span className="font-serif text-2xl lg:text-3xl font-bold text-primary-dark tracking-tight">
                Dustin Velora
              </span>
            </Link>

            {/* Desktop nav */}
            <div className="hidden lg:flex items-center gap-6 flex-1 justify-center">
              <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">Home</Link>
              <div className="relative group">
                <Link href="/products" className="text-sm font-medium hover:text-primary transition-colors">Shop All</Link>
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-[600px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 bg-white shadow-2xl rounded-lg p-6 grid grid-cols-3 gap-4">
                  {CATEGORIES.map((cat) => (
                    <Link key={cat.slug} href={`/products/${cat.slug}`} className="block p-3 rounded hover:bg-blush transition-colors">
                      <div className="font-serif text-sm font-semibold text-primary-dark">{cat.name}</div>
                      <div className="text-xs text-charcoal/60 mt-1">{cat.description}</div>
                    </Link>
                  ))}
                </div>
              </div>
              <Link href="/about" className="text-sm font-medium hover:text-primary transition-colors">About</Link>
              <Link href="/contact" className="text-sm font-medium hover:text-primary transition-colors">Contact</Link>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4">
              <button onClick={() => setSearchOpen(!searchOpen)} className="hover:text-primary transition-colors" aria-label="Search">
                <Search size={20} />
              </button>
              <Link href={isAuthenticated ? '/account' : '/login'} className="hover:text-primary transition-colors" aria-label="Account">
                <User size={20} />
              </Link>
              <Link href="/account" className="hidden lg:block hover:text-primary transition-colors" aria-label="Wishlist">
                <Heart size={20} />
              </Link>
              <button onClick={() => setIsOpen(true)} className="relative hover:text-primary transition-colors" aria-label="Cart">
                <ShoppingBag size={20} />
                {itemCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-gold text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium animate-pulse-soft">
                    {itemCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Search bar */}
          {searchOpen && (
            <div className="mt-3 pb-3 animate-fade-in">
              <form onSubmit={(e) => { e.preventDefault(); window.location.href = `/products?search=${encodeURIComponent(searchQuery)}`; }} className="flex gap-2">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for wedding essentials..."
                  className="flex-1 px-4 py-2 border border-copper/30 rounded-full focus:outline-none focus:border-primary bg-white/80"
                  autoFocus
                />
                <button type="submit" className="px-6 py-2 bg-primary text-white rounded-full hover:bg-primary-dark transition-colors">Search</button>
              </form>
            </div>
          )}
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-lg animate-fade-in">
            <div className="container mx-auto px-4 py-4 max-h-[80vh] overflow-y-auto">
              <Link href="/" className="block py-2 text-sm font-medium border-b border-blush">Home</Link>
              <Link href="/products" className="block py-2 text-sm font-medium border-b border-blush">Shop All</Link>
              <div className="py-2">
                <div className="text-xs font-semibold text-primary uppercase tracking-wider mb-2">Categories</div>
                {CATEGORIES.map((cat) => (
                  <Link key={cat.slug} href={`/products/${cat.slug}`} className="block py-1.5 pl-4 text-sm text-charcoal/70">
                    {cat.name}
                  </Link>
                ))}
              </div>
              <Link href="/about" className="block py-2 text-sm font-medium border-t border-blush">About</Link>
              <Link href="/contact" className="block py-2 text-sm font-medium border-b border-blush">Contact</Link>
              {isAuthenticated ? (
                <Link href="/account" className="block py-2 text-sm font-medium">My Account ({user?.name})</Link>
              ) : (
                <>
                  <Link href="/login" className="block py-2 text-sm font-medium">Login</Link>
                  <Link href="/register" className="block py-2 text-sm font-medium">Register</Link>
                </>
              )}
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
