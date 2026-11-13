import { useState } from 'react';
import { Button, GlassSettingsRow, GlassSwitch, Select, Surface, TextField } from '../../src';
import { chatSolidVars } from '../data/chatTheme';
import { FONT_OPTIONS } from '../data/settingsSamples';
import { Icon } from '../ui/Icon';

export function SettingsRowDemo({ p }) {
  const [on, setOn] = useState(true);
  const [font, setFont] = useState('default');
  const [name, setName] = useState('Maya');
  const [opened, setOpened] = useState(null);
  const d = (text) => (p.descriptions ? text : undefined);
  const i = (name) => (p.icons ? <Icon name={name} /> : undefined);

  return (
    <div className="flex w-[560px] max-w-full flex-col items-center gap-3">
      <Surface radius={20} className="flex w-full flex-col divide-y divide-white/10 px-5 py-1" style={chatSolidVars()}>
        <GlassSettingsRow size={p.size} disabled={p.disabled} icon={i('sparkle')} label="Artifacts" description={d('Make documents and apps in a panel next to the chat.')} control={<GlassSwitch checked={on} onChange={setOn} />} />
        <GlassSettingsRow size={p.size} icon={i('doc')} label="Chat font" description={d('Used for messages and replies.')} control={<Select options={FONT_OPTIONS} value={font} onChange={setFont} className="w-44" />} />
        <GlassSettingsRow size={p.size} icon={i('download')} label="Export data" description={d('Download every chat as a file.')} control={<Button size="sm">Export</Button>} />
        <GlassSettingsRow size={p.size} icon={i('globe')} label="Language" description={d('For the interface and replies.')} value="English" onClick={() => setOpened('Language')} />
        <GlassSettingsRow size={p.size} stacked icon={i('user')} label="What should Aurora call you?" control={<TextField value={name} onChange={setName} className="w-full" />} />
        <GlassSettingsRow size={p.size} icon={i('trash')} tone="negative" label="Delete account" description={d('This can’t be undone.')} control={<Button size="sm">Delete</Button>} />
      </Surface>
      <p className="m-0 text-[13px] text-white/70">{opened ? `Opened “${opened}”` : `Artifacts ${on ? 'on' : 'off'}`}</p>
    </div>
  );
}
