import { GlassProgressRing } from '../../src';
import { pickGlass } from '../data/glass';

export function ProgressRingDemo({ p }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-8 text-white">
      <GlassProgressRing
        {...pickGlass(p)}
        value={p.value}
        size={p.size}
        strokeWidth={p.strokeWidth}
        tone={p.tone}
        roundCaps={p.roundCaps}
        showValue={p.showValue}
        label={p.label || undefined}
        surface={p.surface}
      />
      {p.companions && (
        <>
          <GlassProgressRing {...pickGlass(p)} value={72} size={p.size * 0.75} strokeWidth={p.strokeWidth * 0.8} tone="positive" label="Move" surface={p.surface} />
          <GlassProgressRing {...pickGlass(p)} value={41} size={p.size * 0.75} strokeWidth={p.strokeWidth * 0.8} tone="warning" label="Stand" surface={p.surface} />
        </>
      )}
    </div>
  );
}
