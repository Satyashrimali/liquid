import { GlassAvatarGroup, GlassCard, GlassTimeline } from '../../src';
import { ORDER_TIMELINE, TEAM } from '../data/dataSamples';
import { pickGlass } from '../data/glass';
import { Icon } from '../ui/Icon';

export function TimelineDemo({ p }) {
  const items = ORDER_TIMELINE.map((it, i) => ({
    ...it,
    icon: p.icons ? <Icon name={it.icon} size="1em" strokeWidth={2.2} /> : undefined,
    tone: p.tone === 'per item' ? it.tone : undefined,
    pending: p.pending ? it.pending : false,
    content: p.extra && i === 1 ? <GlassAvatarGroup items={TEAM.slice(0, 3).map((name) => ({ name }))} size="xs" /> : undefined,
  }));
  return (
    <GlassCard {...pickGlass(p)} title="Tracking" subtitle="Order #LQ-20931" style={{ width: p.width, maxWidth: '100%' }}>
      <GlassTimeline
        items={items}
        timePosition={p.timePosition}
        markerSize={p.markerSize}
        lineStyle={p.lineStyle}
        tone={p.tone === 'per item' ? 'accent' : p.tone}
      />
    </GlassCard>
  );
}
