import { TextReveal } from '../../src';
import { STORY } from '../data/motionSamples';
import { ScrollBox } from '../ui/ScrollBox';

export function TextRevealDemo({ p }) {
  return (
    <ScrollBox>
      {(ref) => (
        <div className="mx-auto max-w-[820px] px-6">
          <div className="h-[340px]" />
          <TextReveal
            scrollContainer={ref}
            effect={p.effect}
            dimOpacity={p.dimOpacity}
            softness={p.softness}
            start={p.start}
            end={p.end}
            className="m-0 text-[clamp(24px,3.6vw,40px)] leading-[1.25] font-semibold tracking-tight"
          >
            {p.text || STORY}
          </TextReveal>
          <div className="h-[420px]" />
        </div>
      )}
    </ScrollBox>
  );
}
