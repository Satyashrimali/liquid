import { Navigate, useParams } from 'react-router';
import { COMPONENTS } from '../data/registry';
import { ComponentPage } from './ComponentPage';

/** /components/:slug → the matching component page, or home if unknown. */
export function ComponentRoute({ bgId, setBgId }) {
  const { slug } = useParams();
  const entry = COMPONENTS.find((c) => c.slug === slug);
  if (!entry) return <Navigate to="/" replace />;
  // key: fresh Customize state for each component
  return <ComponentPage key={entry.slug} entry={entry} bgId={bgId} setBgId={setBgId} />;
}
