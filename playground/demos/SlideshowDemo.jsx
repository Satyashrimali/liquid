import { GlassSlideshow } from '../../src';
import { pickGlass } from '../data/glass';
import { SLIDES } from '../data/slides';

const ITEMS = SLIDES.map((s) => ({ id: s.id, src: s.src, kicker: s.kicker, title: s.title, text: s.line }));

export function SlideshowDemo({ p }) {
  return (
    <GlassSlideshow
      items={ITEMS}
      effect={p.effect}
      duration={p.duration}
      autoplay={p.autoplay}
      interval={p.interval}
      pauseOnHover={p.pauseOnHover}
      controls={p.controls}
      arrows={p.arrows}
      dots={p.dots}
      captionPosition={p.captionPosition}
      shade={p.shade}
      aspectRatio={p.aspectRatio}
      slideRadius={p.slideRadius}
      kenBurnsScale={p.kenBurnsScale}
      className="w-[880px] max-w-full text-white"
      {...pickGlass(p)}
    />
  );
}
