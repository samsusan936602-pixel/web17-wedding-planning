import Hero from '@/components/home/Hero';
import CategoryShowcase from '@/components/home/CategoryShowcase';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import PromoBanner from '@/components/home/PromoBanner';
import Newsletter from '@/components/home/Newsletter';
import { getAllProducts } from '@/lib/data/products';

export default function HomePage() {
  const products = getAllProducts();
  return (
    <>
      <Hero />
      <CategoryShowcase />
      <FeaturedProducts products={products} />
      <PromoBanner />
      <Newsletter />
    </>
  );
}
