import { GlassSurface, Marquee, Surface } from '../../src';
import { LOGOS, QUOTES } from '../data/motionSamples';

export function MarqueeDemo({ p }) {
  const vertical = p.direction === 'up' || p.direction === 'down';
  const opposite = { left: 'right', right: 'left', up: 'down', down: 'up' }[p.direction];
  const settings = { speed: p.speed, gap: p.gap, pauseOnHover: p.pauseOnHover, fade: p.fade, paused: p.paused };

  const logos = LOGOS.map((name) => (
    <GlassSurface key={name} radius={999} className="px-5 py-2.5 text-[15px] font-semibold tracking-tight whitespace-nowrap text-white">
      {name}
    </GlassSurface>
  ));
  const quotes = QUOTES.map((q) => (
    <Surface key={q.who} radius={20} className="flex w-[280px] flex-col gap-3 p-5 text-white" style={{ '--lg-solid': 'rgb(20 20 24 / 0.86)' }}>
      <p className="m-0 text-[14px] leading-relaxed">“{q.text}”</p>
      <p className="m-0 text-[12px] text-white/55">{q.who}</p>
    </Surface>
  ));

  if (vertical) {
    return (
      <div className="flex h-[440px] w-full max-w-[640px] gap-4">
        <Marquee {...settings} direction={p.direction} className="h-full flex-1">
          {quotes}
        </Marquee>
        {p.rows === 'both' && (
          <Marquee {...settings} direction={opposite} className="h-full flex-1">
            {[...quotes].reverse()}
          </Marquee>
        )}
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col gap-5">
      {p.rows !== 'quotes' && (
        <Marquee {...settings} direction={p.direction}>
          {logos}
        </Marquee>
      )}
      {p.rows !== 'logos' && (
        <Marquee {...settings} direction={p.rows === 'both' ? opposite : p.direction}>
          {quotes}
        </Marquee>
      )}
    </div>
  );
}
