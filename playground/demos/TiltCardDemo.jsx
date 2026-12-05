import { GlassTiltCard } from '../../src';
import { pickGlass } from '../data/glass';
import { PHOTOS } from '../data/motionSamples';

/* A membership pass: tilt it, and the glare and foil follow. */
export function TiltCardDemo({ p }) {
  return (
    <GlassTiltCard
      maxTilt={p.maxTilt}
      hoverScale={p.hoverScale}
      glare={p.glare}
      glareOpacity={p.glareOpacity}
      holo={p.holo}
      holoOpacity={p.holoOpacity}
      perspective={p.perspective}
      radius={24}
      classNames={{ card: 'w-[340px] max-w-[calc(100vw-64px)] text-white' }}
      {...pickGlass(p)}
    >
      <div className="relative h-[150px] overflow-hidden">
        <img src={PHOTOS.jellyfish} alt="" className="size-full object-cover" draggable={false} />
        <span className="absolute top-3 left-3 rounded-full bg-black/45 px-2.5 py-1 text-[11px] font-semibold tracking-[0.12em] uppercase backdrop-blur-md">Premium</span>
      </div>
      <div className="flex flex-col gap-1 p-5">
        <div className="text-[12px] font-semibold tracking-[0.14em] text-white/60 uppercase">Glass Pass</div>
        <div className="text-[24px] font-semibold tracking-tight">Midnight Tide</div>
        <div className="mt-3 flex items-end justify-between font-mono text-[13px] text-white/75">
          <span>•••• 2026</span>
          <span>No. 0042</span>
        </div>
      </div>
    </GlassTiltCard>
  );
}
