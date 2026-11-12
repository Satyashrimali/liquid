import { GlassSwitch } from '../../src';
import { pickGlass } from '../data/glass';

export function SwitchDemo({ p }) {
  return (
    <div className="flex flex-col items-center gap-10">
      <div style={{ transform: `scale(${p.scale})` }}>
        <GlassSwitch {...pickGlass(p)} defaultChecked aria-label="Wi-Fi" />
      </div>
      <p className="rounded-full bg-black/55 px-3 py-1 text-[11px] text-white/80 backdrop-blur">Click it, or grab the knob and slide</p>
    </div>
  );
}
