import type { Metadata } from 'next';
import { Playfair_Display, Montserrat } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/lib/context/CartContext';
import { AuthProvider } from '@/lib/context/AuthContext';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CartDrawer from '@/components/layout/CartDrawer';

const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair', display: 'swap' });
const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-montserrat', display: 'swap' });

export const metadata: Metadata = {
  title: 'Dustin Velora — Beautiful Details For Your Perfect Wedding',
  description: 'Elegant wedding planning essentials: planner books, checklists, budget planners, ceremony items, guest books, welcome signs, table numbers, bridal party gifts, bride accessories, reception decorations, and photo props.',
  keywords: ['wedding planning', 'wedding ideas', 'bridal shower', 'wedding planner book', 'wedding guest book', 'wedding decorations', 'bridesmaid gifts'],
  openGraph: {
    title: 'Dustin Velora — Beautiful Details For Your Perfect Wedding',
    description: 'Elegant wedding planning essentials for your special day.',
    type: 'website',
    locale: 'en_US',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${montserrat.variable}`}>
      <body>
        <AuthProvider>
          <CartProvider>
            <Navbar />
            <main className="min-h-screen">{children}</main>
            <CartDrawer />
            <Footer />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
