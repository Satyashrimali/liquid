import { useState } from 'react';
import { GlassButton, GlassSurface, ScrambleText } from '../../src';
import { Icon } from '../ui/Icon';

export function ScrambleTextDemo({ p }) {
  const [run, setRun] = useState(0);
  const common = { duration: p.duration, speed: p.speed, from: p.from, trigger: p.trigger, classNames: { scrambled: 'text-[#5ac8fa]' } };
  return (
    <div key={run} className="flex max-w-[720px] flex-col items-center gap-6 px-4 text-center text-white">
      <GlassSurface radius={999} className="px-4 py-1.5 font-mono text-[12px] tracking-[0.2em] text-white uppercase">
        <ScrambleText {...common}>Access granted</ScrambleText>
      </GlassSurface>
      <ScrambleText {...common} as="h2" className="m-0 font-mono text-[clamp(28px,5.5vw,60px)] leading-tight font-bold tracking-tight">
        {p.text}
      </ScrambleText>
      <GlassButton className="text-white" onClick={() => setRun((r) => r + 1)}>
        <Icon name="reset" size={16} /> Replay
      </GlassButton>
    </div>
  );
}
