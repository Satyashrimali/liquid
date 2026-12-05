import { ScrollVelocity } from '../../src';
import { ScrollBox } from '../ui/ScrollBox';

/* Two rows going opposite ways — solid and outlined type — that speed up and lean with the scroll. */
export function ScrollVelocityDemo({ p }) {
  const words = p.text.split('·').map((w) => w.trim()).filter(Boolean);
  const row = (scrollRef, direction, outline) => (
    <ScrollVelocity scrollContainer={scrollRef} speed={p.speed} velocity={p.velocity} skew={p.skew} direction={direction} reverseOnScrollUp={p.reverseOnScrollUp} className="py-2">
      {words.map((w, i) => (
        <span key={i} className="flex items-center gap-12">
          <span
            className="text-[clamp(56px,9vw,120px)] leading-none font-black tracking-tight uppercase"
            style={outline ? { color: 'transparent', WebkitTextStroke: '1.5px rgb(255 255 255 / 0.7)' } : undefined}
          >
            {w}
          </span>
          <span className="size-4 rounded-full bg-[#5ac8fa]" />
        </span>
      ))}
    </ScrollVelocity>
  );
  return (
    <ScrollBox>
      {(ref) => (
        <div className="py-[220px]">
          <div className="flex flex-col gap-2">
            {row(ref, 'left', false)}
            {row(ref, 'right', true)}
          </div>
          <p className="mt-16 text-center text-[14px] text-white/50">Scroll fast — then scroll back up.</p>
          <div className="h-[500px]" />
        </div>
      )}
    </ScrollBox>
  );
}
