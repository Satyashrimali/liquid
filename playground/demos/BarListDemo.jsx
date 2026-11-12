import { GlassBarList, GlassCard } from '../../src';
import { TOP_PAGES } from '../data/dataSamples';
import { pickGlass } from '../data/glass';
import { Icon } from '../ui/Icon';

export function BarListDemo({ p }) {
  const items = TOP_PAGES.map((it) => ({ ...it, icon: p.icons ? <Icon name={it.icon} size={15} /> : undefined }));
  return (
    <GlassCard {...pickGlass(p)} title="Top pages" subtitle="Last 30 days" style={{ width: p.width, maxWidth: '100%' }}>
      <GlassBarList
        items={items}
        sort={p.sort}
        tone={p.tone}
        barOpacity={p.barOpacity}
        barHeight={p.barHeight}
        gap={p.gap}
        limit={p.limit || undefined}
        showShare={p.showShare}
        labelHeader={p.headers ? 'Page' : undefined}
        valueHeader={p.headers ? 'Visitors' : undefined}
      />
    </GlassCard>
  );
}
