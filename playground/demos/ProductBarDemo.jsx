import { GlassProductBar } from '../../src';
import { pickGlass } from '../data/glass';

const LINKS = [
  { label: 'Overview', href: '#overview', active: true },
  { label: 'Tech Specs', href: '#specs' },
  { label: 'Compare', href: '#compare' },
];

export function ProductBarDemo({ p }) {
  return (
    <div className="w-full">
      <GlassProductBar
        {...pickGlass(p)}
        radius={p.radius}
        title={p.title}
        subtitle={p.subtitle || undefined}
        links={p.links ? LINKS : []}
        secondaryAction={p.secondary ? { label: p.secondary, onClick: () => {} } : undefined}
        primaryAction={p.primary ? { label: p.primary, onClick: () => {} } : undefined}
        size={p.size}
        maxWidth={p.maxWidth}
        className="text-white"
        onClickCapture={(e) => e.target.closest('a') && e.preventDefault()}
      />
    </div>
  );
}
