import { ScrollShowcase } from '../../src';
import { pickGlass } from '../data/glass';
import { SHOWCASE_STEPS } from '../data/motionSamples';
import { ScrollBox } from '../ui/ScrollBox';

export function ScrollShowcaseDemo({ p }) {
  return (
    <ScrollBox>
      {(ref) => (
        <>
          <div className="grid h-[300px] place-items-center px-6 text-center">
            <div>
              <h2 className="m-0 text-[clamp(30px,5vw,52px)] font-bold tracking-tight">Lumen One</h2>
              <p className="mt-2 text-[15px] text-white/60">Scroll to take the tour.</p>
            </div>
          </div>
          <ScrollShowcase
            scrollContainer={ref}
            steps={SHOWCASE_STEPS}
            transition={p.transition}
            mediaPosition={p.mediaPosition}
            mediaHeight={p.mediaHeight}
            mediaRadius={p.mediaRadius}
            stepHeight={p.stepHeight}
            inactiveOpacity={p.inactiveOpacity}
            dots={p.dots}
            duration={p.duration}
            className="mx-auto max-w-[1040px] px-6 text-white"
            style={{ '--lg-muted': 'rgb(255 255 255 / 0.65)', '--lg-accent': '#5ac8fa' }}
            {...pickGlass(p)}
          />
          <div className="grid h-[360px] place-items-center text-[15px] text-white/50">The rest of the page.</div>
        </>
      )}
    </ScrollBox>
  );
}
