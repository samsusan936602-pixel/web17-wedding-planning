import { getAllProducts } from '@/lib/data/products';
import ProductDetailView from './ProductDetailView';

export function generateStaticParams() {
  return getAllProducts().map((p) => ({
    category: p.category,
    slug: p.slug,
  }));
}

export default function Page() {
  return <ProductDetailView />;
}
