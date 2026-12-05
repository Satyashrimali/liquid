import { GlassScrollProgress } from '../../src';
import { pickGlass } from '../data/glass';
import { PHOTOS, STORY } from '../data/motionSamples';
import { ScrollBox } from '../ui/ScrollBox';

/* In the preview it sits over a scrolling box; on a page it pins to the window by itself. */
const SPOTS = {
  'top-left': 'absolute top-4 left-4',
  'top-right': 'absolute top-4 right-4',
  'top-center': 'absolute top-4 left-1/2 -translate-x-1/2',
  'bottom-left': 'absolute bottom-4 left-4',
  'bottom-right': 'absolute bottom-4 right-4',
  'bottom-center': 'absolute bottom-4 left-1/2 -translate-x-1/2',
};

export function ScrollProgressDemo({ p }) {
  const bar = p.appearance === 'bar';
  const where = bar ? (p.placement.startsWith('bottom') ? 'absolute inset-x-0 bottom-0' : 'absolute inset-x-0 top-0') : SPOTS[p.placement];
  return (
    <ScrollBox
      overlay={(ref) => (
        <GlassScrollProgress
          key={p.appearance}
          scrollContainer={ref}
          fixed={false}
          appearance={p.appearance}
          showAfter={p.showAfter}
          backToTop={p.backToTop}
          label={p.label || undefined}
          size={p.size}
          barHeight={p.barHeight}
          color={p.color || undefined}
          className={`${where} z-[61] text-white`}
          {...pickGlass(p)}
        />
      )}
    >
      {() => (
        <article className="mx-auto max-w-[680px] px-6 pt-16 pb-28">
          <p className="m-0 text-[13px] font-semibold tracking-[0.14em] text-[#5ac8fa] uppercase">Journal</p>
          <h2 className="mt-2 mb-6 text-[clamp(28px,4.4vw,44px)] leading-tight font-bold tracking-tight">How we made glass feel real</h2>
          <img src={PHOTOS.jellyfish} alt="" className="mb-8 aspect-[16/9] w-full rounded-3xl object-cover" />
          {[0, 1, 2].map((k) => (
            <div key={k}>
              <p className="text-[16px] leading-[1.75] text-white/75">{STORY}</p>
              <p className="text-[16px] leading-[1.75] text-white/75">
                Light bends most at the rim, where the glass curves away from you. So that is where we push the picture outwards, a little more for each colour, which gives the faint rainbow you see on real glass.
              </p>
              <img src={[PHOTOS.berries, PHOTOS.fjord, PHOTOS.concert][k]} alt="" className="my-8 aspect-[16/9] w-full rounded-3xl object-cover" />
            </div>
          ))}
          <p className="text-[16px] leading-[1.75] text-white/75">Thanks for reading to the end.</p>
        </article>
      )}
    </ScrollBox>
  );
}
