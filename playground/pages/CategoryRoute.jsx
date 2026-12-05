import { Navigate, useParams } from 'react-router';
import { CATEGORIES } from '../data/registry';
import { CategoryPage } from './CategoryPage';

/** /categories/:slug → that category's page, or the list of categories if unknown. */
export function CategoryRoute() {
  const { slug } = useParams();
  const category = CATEGORIES.find((c) => c.slug === slug);
  if (!category) return <Navigate to="/categories" replace />;
  return <CategoryPage category={category} />;
}
