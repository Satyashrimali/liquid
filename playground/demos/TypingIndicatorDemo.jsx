import { GlassTypingIndicator } from '../../src';
import { pickGlass } from '../data/glass';

export function TypingIndicatorDemo({ p }) {
  return (
    <div className="flex flex-col items-center gap-6 text-white">
      <GlassTypingIndicator {...pickGlass(p)} radius={p.radius} type={p.type} label={p.label || undefined} bubble={p.bubble} size={p.size} className="text-white" />
      <div className="flex flex-wrap items-center justify-center gap-6 rounded-2xl bg-black/55 px-6 py-4 backdrop-blur-md">
        <GlassTypingIndicator type="dots" size="sm" />
        <GlassTypingIndicator type="pulse" size="sm" label="Searching the web" />
        <GlassTypingIndicator type="shimmer" size="sm" label="Thinking…" />
      </div>
    </div>
  );
}
