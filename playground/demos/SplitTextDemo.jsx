import { useState } from 'react';
import { GlassButton, SplitText } from '../../src';
import { Icon } from '../ui/Icon';

export function SplitTextDemo({ p }) {
  const [run, setRun] = useState(0);
  return (
    <div className="flex max-w-[760px] flex-col items-center gap-8 px-4 text-center text-white">
      <SplitText
        key={`${run}-${p.effect}-${p.by}-${p.trigger}`}
        as="h2"
        by={p.by}
        effect={p.effect}
        stagger={p.stagger}
        duration={p.duration}
        trigger={p.trigger}
        className="m-0 text-[clamp(36px,7vw,76px)] leading-[1.02] font-bold tracking-tight [text-shadow:0_2px_24px_rgb(0_0_0/0.35)]"
      >
        {p.text}
      </SplitText>
      <GlassButton className="text-white" onClick={() => setRun((r) => r + 1)}>
        <Icon name="reset" size={16} /> Replay
      </GlassButton>
    </div>
  );
}
