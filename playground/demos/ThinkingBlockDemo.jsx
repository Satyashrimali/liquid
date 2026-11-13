import { useEffect, useState } from 'react';
import { GlassThinkingBlock, Surface } from '../../src';
import { THINKING_STEPS, THINKING_TEXT } from '../data/chatContent';
import { chatSolidVars } from '../data/chatTheme';
import { pickGlass } from '../data/glass';

export function ThinkingBlockDemo({ p }) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (!p.active) return undefined;
    const t = setInterval(() => setStep((s) => (s + 1) % THINKING_STEPS.length), 1600);
    return () => clearInterval(t);
  }, [p.active]);

  return (
    <Surface radius={24} className="flex w-[560px] max-w-full flex-col gap-3 p-6 text-white" style={chatSolidVars()}>
      <GlassThinkingBlock
        {...pickGlass(p)}
        key={String(p.open)}
        active={p.active}
        duration={p.duration}
        summary={p.summary ? (p.active ? THINKING_STEPS[step] : 'Planned three days by neighbourhood') : undefined}
        defaultOpen={p.open}
        surface={p.surface}
        size={p.size}
      >
        {THINKING_TEXT}
      </GlassThinkingBlock>
      <p className="m-0 text-[15px] leading-relaxed text-white/90">Here’s a relaxed three-day plan for Lisbon, with time to wander…</p>
    </Surface>
  );
}
