import { RotatingText } from '../../src';
import { pickGlass } from '../data/glass';

export function RotatingTextDemo({ p }) {
  const words = p.words.split(',').map((w) => w.trim()).filter(Boolean);
  return (
    <h2 className="m-0 flex flex-wrap items-center justify-center gap-x-[0.3em] gap-y-2 px-4 text-center text-[clamp(32px,6vw,64px)] leading-tight font-bold tracking-tight text-white">
      <span>Build something</span>
      <RotatingText
        key={words.join('|')}
        words={words}
        effect={p.effect}
        interval={p.interval}
        stagger={p.stagger}
        surface={p.surface}
        className="text-white"
        {...pickGlass(p)}
      />
    </h2>
  );
}
