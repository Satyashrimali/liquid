import { useState } from 'react';
import { Button, GlassSettingsRow, GlassSettingsSection, GlassSwitch, Surface } from '../../src';
import { chatSolidVars } from '../data/chatTheme';
import { pickGlass } from '../data/glass';
import { CAPABILITIES } from '../data/settingsSamples';

export function SettingsSectionDemo({ p }) {
  const initial = { search: true, memory: true, artifacts: true, code: false };
  const [caps, setCaps] = useState(initial);

  return (
    <Surface radius={24} className="w-[600px] max-w-full p-6" style={chatSolidVars()}>
      <GlassSettingsSection
        {...pickGlass(p)}
        radius={p.radius}
        title={p.title ? 'What Aurora can do' : undefined}
        description={p.description ? 'Turn features on or off for all your chats.' : undefined}
        actions={p.actions ? <Button size="sm" onClick={() => setCaps(initial)}>Reset</Button> : undefined}
        dividers={p.dividers}
        surface={p.surface}
        className="text-white"
      >
        {CAPABILITIES.map((c) => (
          <GlassSettingsRow key={c.key} label={c.label} description={c.description} control={<GlassSwitch checked={caps[c.key]} onChange={(on) => setCaps((x) => ({ ...x, [c.key]: on }))} />} />
        ))}
      </GlassSettingsSection>
    </Surface>
  );
}
