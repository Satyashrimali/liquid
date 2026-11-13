import { GlassKbd, Surface } from '../../src';
import { chatSolidVars } from '../data/chatTheme';
import { SHORTCUTS } from '../data/settingsSamples';

export function KbdDemo({ p }) {
  const mac = p.platform === 'auto' ? undefined : p.platform === 'mac';
  return (
    <div className="flex flex-col items-center gap-5 text-white">
      <GlassKbd keys={p.keys} appearance={p.appearance} size={p.size} mac={mac} className={p.appearance === 'plain' ? 'text-[18px]' : undefined} />
      <Surface radius={18} className="flex w-[360px] max-w-full flex-col divide-y divide-white/10 px-4 py-1" style={chatSolidVars()}>
        {SHORTCUTS.map((s) => (
          <div key={s.label} className="flex items-center justify-between py-2.5 text-[14px]">
            {s.label}
            <GlassKbd keys={s.keys} appearance={p.appearance} size="sm" mac={mac} />
          </div>
        ))}
      </Surface>
    </div>
  );
}
