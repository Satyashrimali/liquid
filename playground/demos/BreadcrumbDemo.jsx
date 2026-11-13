import { useState } from 'react';
import { GlassBreadcrumb, GlassSurface } from '../../src';
import { BREADCRUMB_TRAIL } from '../data/landingSamples';
import { Icon } from '../ui/Icon';

export function BreadcrumbDemo({ p }) {
  const [went, setWent] = useState(null);
  const items = BREADCRUMB_TRAIL.map((it) => ({
    label: it.label,
    icon: p.icons && it.icon ? <Icon name={it.icon} /> : undefined,
    onClick: it.href ? () => setWent(it.label) : undefined,
  }));

  return (
    <div className="flex flex-col items-center gap-4">
      <GlassSurface radius={16} className="flex items-center px-4 py-2.5 text-white">
        <GlassBreadcrumb key={p.maxItems} items={items} separator={p.separator === 'custom' ? '·' : p.separator} maxItems={p.maxItems || undefined} size={p.size} />
      </GlassSurface>
      <p className="m-0 text-[13px] text-white/80 drop-shadow">{went ? `Went to “${went}”` : p.maxItems ? 'Press … to show the hidden pages' : 'Earlier pages are links; the last one is the current page'}</p>
    </div>
  );
}
