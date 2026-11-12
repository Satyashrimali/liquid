import { useState } from 'react';
import { GlassAvatarGroup, GlassCard } from '../../src';
import { TEAM } from '../data/dataSamples';
import { pickGlass } from '../data/glass';

const STATUSES = ['online', undefined, 'away', undefined, 'busy'];

export function AvatarGroupDemo({ p }) {
  const [clicked, setClicked] = useState(null);
  const items = TEAM.slice(0, p.count).map((name, i) => ({ name, status: p.status ? STATUSES[i % STATUSES.length] : undefined }));
  return (
    <GlassCard title="Design review" subtitle={`${p.count} people invited`} style={{ width: 420, maxWidth: '100%' }}>
      <div className="flex flex-col gap-4">
        <GlassAvatarGroup
          {...pickGlass(p)}
          items={items}
          max={p.max}
          size={p.size}
          overlap={p.overlap}
          spreadOnHover={p.spreadOnHover}
          ring={p.ring}
          shape={p.shape}
          appearance={p.appearance}
          onItemClick={p.clickable ? (item) => setClicked(item.name) : undefined}
          onMoreClick={p.clickable ? (hidden) => setClicked(`${hidden.length} more`) : undefined}
        />
        {p.clickable && <p className="m-0 text-[13px] text-(--lg-muted)">{clicked ? `Clicked: ${clicked}` : 'Click an avatar or “+N”'}</p>}
      </div>
    </GlassCard>
  );
}
