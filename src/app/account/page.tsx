'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { User, Package, Heart, LogOut, MapPin } from 'lucide-react';
import { useAuth } from '@/lib/context/AuthContext';

export default function AccountPage() {
  const { user, isAuthenticated, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) router.push('/login');
  }, [isAuthenticated, router]);

  if (!isAuthenticated || !user) return null;

  return (
    <div className="container mx-auto px-4 max-w-5xl py-10">
      <h1 className="font-serif text-3xl font-bold text-primary-dark mb-2">My Account</h1>
      <div className="gold-divider w-32 mb-8" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                <User size={28} className="text-primary" />
              </div>
              <div>
                <p className="font-serif text-lg font-semibold text-primary-dark">{user.name}</p>
                <p className="text-sm text-charcoal/60">{user.email}</p>
              </div>
            </div>
            <nav className="space-y-1">
              <Link href="/account" className="flex items-center gap-3 px-3 py-2 rounded-lg bg-blush text-primary text-sm font-medium">
                <User size={18} /> Profile
              </Link>
              <Link href="/account" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-blush text-sm text-charcoal/70">
                <Package size={18} /> Orders
              </Link>
              <Link href="/account" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-blush text-sm text-charcoal/70">
                <Heart size={18} /> Wishlist
              </Link>
              <Link href="/account" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-blush text-sm text-charcoal/70">
                <MapPin size={18} /> Addresses
              </Link>
              <button onClick={() => { logout(); router.push('/'); }} className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-blush text-sm text-primary">
                <LogOut size={18} /> Sign Out
              </button>
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="font-serif text-xl font-semibold text-primary-dark mb-4">Profile Information</h2>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <label className="text-charcoal/50 text-xs">Full Name</label>
                <p className="font-medium mt-1">{user.name}</p>
              </div>
              <div>
                <label className="text-charcoal/50 text-xs">Email</label>
                <p className="font-medium mt-1">{user.email}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="font-serif text-xl font-semibold text-primary-dark mb-4">Recent Orders</h2>
            <div className="text-center py-8 text-charcoal/50">
              <Package size={40} className="mx-auto mb-3 text-blush" />
              <p className="text-sm">No orders yet. <Link href="/products" className="text-primary hover:underline">Start shopping</Link></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
