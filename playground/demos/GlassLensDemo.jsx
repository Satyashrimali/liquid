import { GlassLens } from '../../src';
import { pickGlass } from '../data/glass';
import { PHOTOS } from '../data/motionSamples';

/* The lens over a photo and big type, where the bending is easy to see. */
export function GlassLensDemo({ p }) {
  return (
    <GlassLens size={p.size} ease={p.ease} always={p.always} hideCursor={p.hideCursor} className="absolute inset-0 overflow-hidden" {...pickGlass(p)}>
      <img src={PHOTOS.concert} alt="" draggable={false} className="absolute inset-0 size-full object-cover opacity-70" />
      <div className="absolute inset-0 grid place-items-center p-6 text-center">
        <div className="text-white">
          <div className="text-[clamp(48px,10vw,128px)] leading-[0.9] font-black tracking-tight uppercase">Liquid</div>
          <div className="text-[clamp(48px,10vw,128px)] leading-[0.9] font-black tracking-tight uppercase">Glass</div>
          <div className="mt-5 text-[14px] text-white/70">Move over the picture.</div>
        </div>
      </div>
    </GlassLens>
  );
}
