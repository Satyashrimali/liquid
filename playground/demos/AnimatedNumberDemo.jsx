import { useState } from 'react';
import { AnimatedNumber, GlassButton, GlassCard } from '../../src';
import { pickGlass } from '../data/glass';

const FORMATS = {
  plain: undefined,
  currency: { style: 'currency', currency: 'USD' },
  compact: { notation: 'compact', maximumFractionDigits: 1 },
  percent: { style: 'percent', maximumFractionDigits: 1 },
};

export function AnimatedNumberDemo({ p }) {
  const [value, setValue] = useState(p.value);
  const shown = p.formatAs === 'percent' ? value / 100000 : value;
  return (
    <GlassCard {...pickGlass(p)} className="flex flex-col items-center gap-5 px-10 py-8 text-white">
      <AnimatedNumber
        key={`${p.formatAs}-${p.from}`}
        value={shown}
        from={p.from}
        duration={p.duration}
        easing={p.easing}
        decimals={p.formatAs === 'plain' ? p.decimals : undefined}
        formatOptions={FORMATS[p.formatAs]}
        prefix={p.formatAs === 'plain' || p.formatAs === 'compact' ? p.prefix || undefined : undefined}
        suffix={p.formatAs === 'plain' || p.formatAs === 'compact' ? p.suffix || undefined : undefined}
        className="font-semibold tracking-tight"
        style={{ fontSize: p.fontSize }}
      />
      <GlassButton size="sm" className="text-white" onClick={() => setValue(Math.round(Math.random() * 100000))} thickness={10} refraction={35}>
        New value
      </GlassButton>
    </GlassCard>
  );
}
