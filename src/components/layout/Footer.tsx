import Link from 'next/link';
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';
import { PaymentIcons } from '@/components/ui/PaymentIcons';
import { CATEGORIES } from '@/lib/categories';

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream/80 mt-20">
      {/* Top section */}
      <div className="container mx-auto px-4 max-w-7xl py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-2xl font-bold text-cream mb-4">Dustin Velora</h3>
            <p className="text-sm leading-relaxed mb-4">
              Beautiful Details For Your Perfect Wedding. We craft elegant wedding essentials to make your special day unforgettable.
            </p>
            <div className="flex gap-3">
              <a href="#" aria-label="Instagram" className="w-9 h-9 rounded-full border border-cream/30 flex items-center justify-center hover:bg-primary hover:border-primary transition-colors"><Instagram size={16} /></a>
              <a href="#" aria-label="Facebook" className="w-9 h-9 rounded-full border border-cream/30 flex items-center justify-center hover:bg-primary hover:border-primary transition-colors"><Facebook size={16} /></a>
              <a href="#" aria-label="Pinterest" className="w-9 h-9 rounded-full border border-cream/30 flex items-center justify-center hover:bg-primary hover:border-primary transition-colors"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.237 2.636 7.855 6.356 9.312-.088-.791-.167-2.005.035-2.868.182-.78 1.172-4.971 1.172-4.971s-.299-.599-.299-1.484c0-1.39.806-2.428 1.81-2.428.853 0 1.265.641 1.265 1.41 0 .858-.546 2.142-.828 3.331-.236.995.499 1.807 1.481 1.807 1.777 0 3.144-1.874 3.144-4.579 0-2.394-1.72-4.068-4.177-4.068-2.845 0-4.515 2.134-4.515 4.34 0 .859.331 1.781.744 2.281a.3.3 0 01.069.288c-.075.315-.243.995-.276 1.135-.043.183-.144.222-.331.134-1.235-.575-2.007-2.379-2.007-3.83 0-3.118 2.265-5.984 6.531-5.984 3.429 0 6.094 2.443 6.094 5.708 0 3.407-2.149 6.149-5.133 6.149-1.003 0-1.946-.521-2.268-1.137l-.617 2.353c-.224.859-.827 1.933-1.232 2.588.927.286 1.91.439 2.929.439 5.523 0 10-4.477 10-10S17.523 2 12 2z"/></svg></a>
              <a href="#" aria-label="Twitter" className="w-9 h-9 rounded-full border border-cream/30 flex items-center justify-center hover:bg-primary hover:border-primary transition-colors"><Twitter size={16} /></a>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-cream mb-4">Shop</h4>
            <ul className="space-y-2 text-sm">
              {CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat.slug}>
                  <Link href={`/products/${cat.slug}`} className="hover:text-gold transition-colors">{cat.name}</Link>
                </li>
              ))}
              <li><Link href="/products" className="hover:text-gold transition-colors">View All Products</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-cream mb-4">Customer Care</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/policies/shipping" className="hover:text-gold transition-colors">Shipping Policy</Link></li>
              <li><Link href="/policies/returns" className="hover:text-gold transition-colors">Return &amp; Refund Policy</Link></li>
              <li><Link href="/policies/privacy" className="hover:text-gold transition-colors">Privacy Policy</Link></li>
              <li><Link href="/policies/terms" className="hover:text-gold transition-colors">Terms of Service</Link></li>
              <li><Link href="/contact" className="hover:text-gold transition-colors">Contact Us</Link></li>
              <li><Link href="/about" className="hover:text-gold transition-colors">About Us</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-cream mb-4">Get in Touch</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 text-gold flex-shrink-0" />
                <span>333 W San Carlos St, Suite 339<br />San Jose, CA 95110</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-gold flex-shrink-0" />
                <a href="tel:+16465358603" className="hover:text-gold transition-colors">(646) 535-8603</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-gold flex-shrink-0" />
                <a href="mailto:support@dustinvelora.com" className="hover:text-gold transition-colors">support@dustinvelora.com</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Payment icons */}
      <div className="border-t border-cream/10">
        <div className="container mx-auto px-4 max-w-7xl py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-cream/50">We accept the following payment methods</p>
            <PaymentIcons className="opacity-90" />
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-cream/10">
        <div className="container mx-auto px-4 max-w-7xl py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-cream/50">
            <p>&copy; {new Date().getFullYear()} Dustin Velora LLC. All rights reserved. Santa Clara County, California, USA.</p>
            <p>Beautiful Details For Your Perfect Wedding</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
