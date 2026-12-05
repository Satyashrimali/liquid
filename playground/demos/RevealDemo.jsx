import { Reveal } from '../../src';
import { PHOTOS, PRODUCTS } from '../data/motionSamples';
import { ScrollBox } from '../ui/ScrollBox';

/* A short product page: heading, a staggered grid of cards, a photo, a closing line — each revealed on scroll. */
export function RevealDemo({ p }) {
  const reveal = { effect: p.effect, distance: p.distance, duration: p.duration, once: p.once, threshold: p.threshold };
  return (
    <ScrollBox key={`${p.effect}-${p.once}-${p.stagger}`}>
      {(ref) => (
        <div className="mx-auto max-w-[920px] px-6 pb-24">
          <div className="grid h-[380px] place-items-center text-center">
            <div>
              <h2 className="m-0 text-[clamp(30px,5vw,52px)] font-bold tracking-tight">Scroll down.</h2>
              <p className="mt-3 text-[15px] text-white/60">Each part of the page animates in as it arrives.</p>
            </div>
          </div>
          <Reveal {...reveal} scrollContainer={ref} className="mb-10 text-center">
            <p className="m-0 text-[13px] font-semibold tracking-[0.14em] text-[#5ac8fa] uppercase">The lineup</p>
            <h3 className="mt-2 mb-0 text-[clamp(26px,4vw,40px)] font-semibold tracking-tight">Find the one for you.</h3>
          </Reveal>
          <Reveal {...reveal} stagger={p.stagger} scrollContainer={ref} className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {PRODUCTS.map((item) => (
              <div key={item.id} className="overflow-hidden rounded-2xl bg-white/[0.06] ring-1 ring-white/10">
                <img src={item.src} alt="" className="aspect-[4/3] w-full object-cover" />
                <div className="p-4">
                  <div className="text-[17px] font-semibold">{item.name}</div>
                  <div className="mt-0.5 text-[13px] text-white/60">{item.price}</div>
                </div>
              </div>
            ))}
          </Reveal>
          <Reveal {...reveal} scrollContainer={ref} className="mt-16 overflow-hidden rounded-[28px]">
            <img src={PHOTOS.fjord} alt="" className="aspect-[16/8] w-full object-cover" />
          </Reveal>
          <Reveal {...reveal} delay={150} scrollContainer={ref} className="mt-16 text-center">
            <h3 className="m-0 text-[clamp(26px,4vw,40px)] font-semibold tracking-tight">Made to be seen.</h3>
            <p className="mx-auto mt-3 max-w-[46ch] text-[15px] leading-relaxed text-white/60">Content that arrives with intent feels considered. Keep it short and subtle.</p>
          </Reveal>
        </div>
      )}
    </ScrollBox>
  );
}
