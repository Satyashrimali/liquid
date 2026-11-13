import { GlassButton, GlassCarousel, GlassMediaCard } from '../../src';
import { pickGlass } from '../data/glass';
import { SLIDES } from '../data/slides';

const renderHero = (s, i, { active }) => (
  <div className="relative h-full min-h-[300px] w-full text-white">
    <img src={s.src} alt="" draggable={false} className="absolute inset-0 size-full object-cover" />
    <div className="absolute inset-0 bg-linear-to-r from-black/60 via-black/20 to-transparent" />
    <div className="absolute inset-y-0 left-0 flex max-w-[70%] flex-col justify-center gap-1 p-8">
      <p className="m-0 text-[12px] font-semibold tracking-widest text-white/70 uppercase">{s.kicker}</p>
      <p className="m-0 text-3xl leading-none font-extrabold tracking-tight sm:text-5xl">{s.title}</p>
    </div>
    <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center gap-3 p-6">
      <GlassButton size="sm" tabIndex={active ? 0 : -1}>
        {s.cta}
      </GlassButton>
      <span className="text-[14px]">
        <b>{s.genre}</b> · {s.line}
      </span>
    </div>
  </div>
);

const renderCard = (s) => <GlassMediaCard media={s.src} title={s.title + '.'} description={s.line} aspectRatio="4 / 3" className="text-white" />;

export function CarouselDemo({ p }) {
  const cards = p.content === 'cards';
  return (
    <GlassCarousel
      {...pickGlass(p)}
      key={`${p.content}-${p.align}`}
      items={SLIDES}
      renderItem={cards ? renderCard : renderHero}
      align={p.align}
      slideWidth={`${p.slideWidth}%`}
      slideHeight={cards ? undefined : p.slideHeight}
      gap={p.gap}
      edgePadding={p.align === 'start' ? p.edgePadding : 0}
      loop={p.loop}
      autoplay={p.autoplay}
      interval={p.interval}
      pauseOnHover={p.pauseOnHover}
      dots={p.dots}
      arrows={p.arrows}
      playButton={p.playButton}
      inactiveOpacity={p.inactiveOpacity}
      inactiveScale={p.inactiveScale}
      slideRadius={cards ? 0 : p.slideRadius}
      draggable={p.draggable}
      parallax={p.parallax}
      thumbnails={p.thumbnails}
      lightbox={p.lightbox}
      lightboxProps={{ renderCaption: (s) => s.title }}
      className="text-white"
    />
  );
}
