import { useState } from 'react';
import { GlassPageDots, useAutoplay } from '../../src';
import { pickGlass } from '../data/glass';

export function PageDotsDemo({ p }) {
  const [page, setPage] = useState(0);
  const count = p.count;
  const current = Math.min(page, count - 1);
  useAutoplay({ enabled: p.progress, interval: p.interval, resetKey: current, onTick: () => setPage((current + 1) % count) });

  return (
    <div className="flex flex-col items-center gap-6 text-white">
      <GlassPageDots
        {...pickGlass(p)}
        count={count}
        value={current}
        onChange={setPage}
        maxDots={p.maxDots}
        dotSize={p.dotSize}
        activeWidth={p.activeWidth}
        gap={p.gap}
        surface={p.surface}
        progressDuration={p.progress ? p.interval : undefined}
      />
      <p className="rounded-full bg-black/55 px-3 py-1 text-[11px] text-white/80 backdrop-blur">
        Page {current + 1} of {count} — click a dot or use the arrow keys
      </p>
    </div>
  );
}
