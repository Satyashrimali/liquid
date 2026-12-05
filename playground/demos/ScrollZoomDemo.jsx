import { GlassButton, ScrollZoom } from '../../src';
import { PHOTOS } from '../data/motionSamples';
import { ScrollBox } from '../ui/ScrollBox';

export function ScrollZoomDemo({ p }) {
  return (
    <ScrollBox>
      {(ref) => (
        <>
          <ScrollZoom
            scrollContainer={ref}
            media={PHOTOS[p.photo]}
            length={p.length}
            startScale={p.startScale}
            startRadius={p.startRadius}
            zoom={p.zoom}
            dim={p.dim}
            intro={
              <h2 className="m-0 self-start pt-8 text-[clamp(26px,4.6vw,52px)] font-bold tracking-tight text-white">Deeper than ever.</h2>
            }
          >
            <div className="flex flex-col items-center gap-5 text-white">
              <p className="m-0 text-[13px] font-semibold tracking-[0.14em] text-white/80 uppercase">Introducing</p>
              <h2 className="m-0 text-[clamp(36px,7vw,80px)] leading-none font-bold tracking-tight">Midnight Tide</h2>
              <GlassButton size="lg" prominent>
                Pre-order
              </GlassButton>
            </div>
          </ScrollZoom>
          <div className="grid h-[420px] place-items-center px-6 text-center text-[15px] text-white/50">The rest of the page carries on as normal.</div>
        </>
      )}
    </ScrollBox>
  );
}
