import { CATEGORIES } from '@/lib/categories';
import CategoryView from './CategoryView';

export function generateStaticParams() {
  return CATEGORIES.map((cat) => ({ category: cat.slug }));
}

export default function Page() {
  return <CategoryView />;
}
