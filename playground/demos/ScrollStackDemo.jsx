import { ScrollStack } from '../../src';
import { PHOTOS } from '../data/motionSamples';
import { ScrollBox } from '../ui/ScrollBox';

const CARDS = [
  { title: 'Design', text: 'Start from glass that already follows the platform.', src: PHOTOS.jellyfish, colour: '#0a84ff' },
  { title: 'Build', text: 'Drop the components in. Every setting is a prop.', src: PHOTOS.berries, colour: '#ff375f' },
  { title: 'Animate', text: 'Backgrounds, text and scroll motion that feel alive.', src: PHOTOS.fjord, colour: '#30d158' },
  { title: 'Ship', text: 'Plain React, no server, works with any framework.', src: PHOTOS.concert, colour: '#bf5af2' },
];

export function ScrollStackDemo({ p }) {
  return (
    <ScrollBox>
      {(ref) => (
        <div className="mx-auto max-w-[760px] px-6">
          <div className="grid h-[300px] place-items-center text-center">
            <div>
              <h2 className="m-0 text-[clamp(30px,5vw,52px)] font-bold tracking-tight">How it works</h2>
              <p className="mt-2 text-[15px] text-white/60">Scroll: the cards pile into a deck.</p>
            </div>
          </div>
          <ScrollStack scrollContainer={ref} stickyTop={p.stickyTop} stackGap={p.stackGap} spacing={p.spacing} scaleStep={p.scaleStep} dim={p.dim} rotate={p.rotate}>
            {CARDS.map((c, i) => (
              <div key={c.title} className="grid h-[300px] grid-cols-[1.1fr_1fr] overflow-hidden rounded-[28px] shadow-[0_24px_60px_rgb(0_0_0/0.5)]" style={{ background: `linear-gradient(140deg, ${c.colour}, #0b0b10 85%)` }}>
                <div className="flex flex-col justify-between p-7">
                  <span className="font-mono text-[13px] text-white/70">0{i + 1}</span>
                  <div>
                    <div className="text-[32px] font-semibold tracking-tight">{c.title}</div>
                    <p className="mt-2 mb-0 text-[15px] leading-relaxed text-white/75">{c.text}</p>
                  </div>
                </div>
                <img src={c.src} alt="" className="size-full object-cover" />
              </div>
            ))}
          </ScrollStack>
          <div className="grid h-[380px] place-items-center text-[15px] text-white/50">The rest of the page.</div>
        </div>
      )}
    </ScrollBox>
  );
}
