import { useState } from 'react';
import { GlassBadge, GlassCard, TONES } from '../../src';
import { pickGlass } from '../data/glass';
import { Icon } from '../ui/Icon';

const TONE_LABELS = { neutral: 'Draft', accent: 'New', positive: 'Paid', negative: 'Failed', warning: 'Pending', info: 'Beta' };

export function BadgeDemo({ p }) {
  const [tags, setTags] = useState(['Design', 'React', 'Glass', 'Motion']);
  const common = { appearance: p.appearance, size: p.size, shape: p.shape, dot: p.dot, ...(p.appearance === 'glass' ? pickGlass(p) : {}) };
  return (
    <GlassCard title="Badges" subtitle="Status, counts and tags" style={{ width: 460, maxWidth: '100%' }}>
      <div className="flex flex-col gap-5">
        <div className="flex items-center gap-3">
          <GlassBadge {...common} tone={p.tone} pulse={p.pulse} icon={p.icon ? <Icon name="check" size="1em" strokeWidth={3} /> : undefined}>
            {p.label}
          </GlassBadge>
          <span className="text-[13px] text-(--lg-muted)">← customised</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {Object.keys(TONES).map((t) => (
            <GlassBadge key={t} {...common} tone={t}>
              {TONE_LABELS[t]}
            </GlassBadge>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {tags.map((t) => (
            <GlassBadge key={t} {...common} tone="accent" onRemove={p.removable ? () => setTags((x) => x.filter((y) => y !== t)) : undefined} removeLabel={`Remove ${t}`}>
              {t}
            </GlassBadge>
          ))}
          {tags.length === 0 && (
            <button type="button" className="cursor-pointer text-[13px] text-(--lg-muted) underline" onClick={() => setTags(['Design', 'React', 'Glass', 'Motion'])}>
              Reset tags
            </button>
          )}
        </div>
      </div>
    </GlassCard>
  );
}
