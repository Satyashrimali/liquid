import { GlassButton, ScrollMask } from '../../src';
import { PHOTOS } from '../data/motionSamples';
import { ScrollBox } from '../ui/ScrollBox';

export function ScrollMaskDemo({ p }) {
  return (
    <ScrollBox>
      {(ref) => (
        <>
          <ScrollMask key={p.shape} scrollContainer={ref} media={PHOTOS[p.photo]} shape={p.shape} text={p.text} length={p.length}>
            <div className="flex flex-col items-center gap-5 text-white [text-shadow:0_2px_30px_rgb(0_0_0/0.5)]">
              <h2 className="m-0 text-[clamp(32px,6vw,68px)] leading-none font-bold tracking-tight">Into the deep.</h2>
              <GlassButton size="lg" prominent>
                Explore
              </GlassButton>
            </div>
          </ScrollMask>
          <div className="grid h-[420px] place-items-center text-[15px] text-white/50">The rest of the page.</div>
        </>
      )}
    </ScrollBox>
  );
}
