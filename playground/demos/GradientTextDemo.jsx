import { GradientText } from '../../src';
import { PALETTES } from '../data/palettes';

export function GradientTextDemo({ p }) {
  return (
    <div className="flex flex-col items-center gap-4 px-4 text-center">
      <GradientText
        as="h2"
        appearance={p.appearance}
        palette={PALETTES[p.palette]}
        duration={p.duration}
        angle={p.angle}
        className="m-0 text-[clamp(40px,8vw,88px)] leading-none font-black tracking-tight text-white/60"
      >
        {p.text}
      </GradientText>
      <p className="m-0 text-[15px] text-white/70">{p.appearance === 'shine' ? 'A sheen sweeps across your text colour.' : 'Your colours flow through the letters.'}</p>
    </div>
  );
}
