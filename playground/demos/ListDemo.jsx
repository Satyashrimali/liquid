import { useState } from 'react';
import { GlassBadge, GlassList } from '../../src';
import { SETTINGS_ROWS } from '../data/dataSamples';
import { pickGlass } from '../data/glass';
import { Icon } from '../ui/Icon';

export function ListDemo({ p }) {
  const [picked, setPicked] = useState(null);
  const items = SETTINGS_ROWS.slice(0, p.count).map((r) => ({
    id: r.id,
    title: r.title,
    subtitle: p.subtitles ? r.subtitle : undefined,
    leading: p.icons ? (
      <span className="grid size-8 place-items-center rounded-[9px] text-white" style={{ background: r.color }}>
        <Icon name={r.icon} size={17} strokeWidth={2} />
      </span>
    ) : undefined,
    trailing: r.badge ? (
      <GlassBadge tone="negative" appearance="solid" size="sm">
        {r.badge}
      </GlassBadge>
    ) : (
      r.trailing
    ),
    selected: p.clickable && picked === r.id,
  }));
  return (
    <GlassList
      {...pickGlass(p)}
      items={items}
      title={p.title ? 'Settings' : undefined}
      description={p.title ? 'glassform demo device' : undefined}
      dividers={p.dividers}
      density={p.density}
      showChevron={p.chevron === 'auto' ? undefined : p.chevron === 'on'}
      onItemClick={p.clickable ? (item) => setPicked(item.id) : undefined}
      footer={p.footer ? 'Changes apply right away.' : undefined}
      radius={p.radius}
      style={{ width: p.width, maxWidth: '100%' }}
    />
  );
}
