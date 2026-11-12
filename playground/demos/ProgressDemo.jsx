import { GlassCard, GlassProgress } from '../../src';
import { pickGlass } from '../data/glass';

const SEGMENTS = [
  { label: 'Photos', value: 38, tone: 'accent' },
  { label: 'Apps', value: 22, tone: 'warning' },
  { label: 'Messages', value: 9, tone: 'positive' },
];

export function ProgressDemo({ p }) {
  return (
    <GlassCard title="Storage" subtitle="128 GB device" style={{ width: p.width, maxWidth: '100%' }}>
      <div className="flex flex-col gap-5">
        <GlassProgress
          {...pickGlass(p)}
          value={p.indeterminate ? undefined : p.value}
          label={p.label || undefined}
          showValue={p.showValue}
          tone={p.tone}
          size={p.size}
          appearance={p.appearance}
          segments={p.segments ? SEGMENTS : undefined}
          aria-label="Storage used"
        />
        {p.segments && (
          <div className="flex flex-wrap gap-4 text-[12.5px] text-(--lg-muted)">
            {SEGMENTS.map((s) => (
              <span key={s.label} className="flex items-center gap-1.5">
                <span className="size-2 rounded-full" style={{ background: `var(--lg-${s.tone === 'accent' ? 'accent' : s.tone})` }} />
                {s.label}
              </span>
            ))}
          </div>
        )}
      </div>
    </GlassCard>
  );
}
