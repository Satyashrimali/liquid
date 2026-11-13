import { useState } from 'react';
import {
  Button,
  GlassAvatar,
  GlassCallout,
  GlassChoiceCards,
  GlassKbd,
  GlassProgress,
  GlassSettingsLayout,
  GlassSettingsRow,
  GlassSettingsSection,
  GlassSwitch,
  Select,
  Surface,
  TextField,
} from '../../src';
import { SAMPLE_USER } from '../data/chatSamples';
import { CHAT_THEME, chatSolidVars } from '../data/chatTheme';
import { pickGlass } from '../data/glass';
import { CAPABILITIES, CONNECTORS, FONT_OPTIONS, SETTINGS_SECTIONS, SHORTCUTS, WORK_OPTIONS } from '../data/settingsSamples';
import { Icon } from '../ui/Icon';
import { ThemePreview } from '../ui/ThemePreview';

/*
 * Glass where people navigate (the section list), solid for the content and
 * its fields: the split the Design guidelines recommend.
 */
export function SettingsLayoutDemo({ p }) {
  const [section, setSection] = useState('appearance');
  const [name, setName] = useState(SAMPLE_USER.name);
  const [nickname, setNickname] = useState('Maya');
  const [work, setWork] = useState('Product management');
  const [prefs, setPrefs] = useState('Keep answers short. Use British spelling.');
  const [mode, setMode] = useState('dark');
  const [font, setFont] = useState('default');
  const [caps, setCaps] = useState({ search: true, memory: true, artifacts: true, code: false });
  const [improve, setImprove] = useState(false);
  const [connectors, setConnectors] = useState(() => Object.fromEntries(CONNECTORS.map((c) => [c.key, c.connected])));

  const sections = SETTINGS_SECTIONS.map((s) => ({ ...s, items: s.items.map((it) => ({ ...it, icon: <Icon name={it.icon} /> })) }));
  const button = (label, extra) => (
    <Button size="sm" {...extra}>
      {label}
    </Button>
  );

  const content = (v) => {
    switch (v) {
      case 'profile':
        return (
          <>
            <GlassSettingsSection>
              <GlassSettingsRow label="Photo" description="Shown in the sidebar and on shared chats." control={<GlassAvatar name={name} size="lg" />} />
              <GlassSettingsRow stacked label="Full name" control={<TextField value={name} onChange={setName} className="w-full" />} />
              <GlassSettingsRow stacked label="What should Aurora call you?" control={<TextField value={nickname} onChange={setNickname} className="w-full" />} />
              <GlassSettingsRow label="What best describes your work?" control={<Select options={WORK_OPTIONS} value={work} onChange={setWork} className="w-56" />} />
            </GlassSettingsSection>
            <GlassSettingsSection title="Personal preferences" description="Aurora considers these in every chat.">
              <GlassSettingsRow stacked label="Preferences" control={<TextField multiline autoGrow rows={3} value={prefs} onChange={setPrefs} className="w-full" />} />
            </GlassSettingsSection>
          </>
        );
      case 'appearance':
        return (
          <>
            <GlassSettingsSection title="Colour mode">
              <GlassChoiceCards
                aria-label="Colour mode"
                className="py-3"
                value={mode}
                onChange={setMode}
                material="solid"
                options={[
                  { value: 'light', label: 'Light', preview: <ThemePreview mode="light" /> },
                  { value: 'system', label: 'Match system', preview: <ThemePreview mode="system" /> },
                  { value: 'dark', label: 'Dark', preview: <ThemePreview mode="dark" /> },
                ]}
              />
            </GlassSettingsSection>
            <GlassSettingsSection title="Text">
              <GlassSettingsRow label="Chat font" description="Used for messages and replies." control={<Select options={FONT_OPTIONS} value={font} onChange={setFont} className="w-48" />} />
            </GlassSettingsSection>
          </>
        );
      case 'account':
        return (
          <GlassSettingsSection>
            <GlassSettingsRow label="Email" description={SAMPLE_USER.email} control={button('Change')} />
            <GlassSettingsRow label="Log out of all devices" description="You’ll need to sign in again everywhere." control={button('Log out')} />
            <GlassSettingsRow label="Delete account" tone="negative" description="Deletes your chats, projects and files. This can’t be undone." control={button('Delete', { tint: 'var(--lg-negative)', className: 'text-white' })} />
          </GlassSettingsSection>
        );
      case 'privacy':
        return (
          <>
            <GlassCallout tone="info" title="Your data, your choice">
              Chats are private to you. You decide what is shared and what Aurora remembers.
            </GlassCallout>
            <GlassSettingsSection title="Privacy settings">
              <GlassSettingsRow label="Export data" description="Download every chat and project as a file." control={button('Export')} />
              <GlassSettingsRow label="Shared chats" onClick={() => {}} value="2 links" />
              <GlassSettingsRow label="Memory" onClick={() => {}} value="On" />
              <GlassSettingsRow label="Help improve Aurora" description="Allow your chats to be used to improve our models." control={<GlassSwitch checked={improve} onChange={setImprove} />} />
            </GlassSettingsSection>
          </>
        );
      case 'billing':
        return (
          <GlassSettingsSection>
            <GlassSettingsRow label="Pro plan" description="€20 a month · renews on 1 December" control={button('Change plan')} />
            <GlassSettingsRow label="Payment method" description="Visa ending in 4242" control={button('Update')} />
            <GlassSettingsRow label="Invoices" onClick={() => {}} value="12" />
          </GlassSettingsSection>
        );
      case 'usage':
        return (
          <>
            <GlassCallout tone="warning" title="You’ve used most of this week’s limit" action={button('Upgrade')}>
              It resets on Monday at 09:00.
            </GlassCallout>
            <GlassSettingsSection title="Plan usage" description="Last updated a minute ago">
              <div className="py-3">
                <GlassProgress label="Current session" value={34} showValue />
              </div>
              <div className="py-3">
                <GlassProgress label="This week" value={82} showValue tone="warning" />
              </div>
            </GlassSettingsSection>
          </>
        );
      case 'capabilities':
        return (
          <GlassSettingsSection title="What Aurora can do" description="Turn features on or off for all your chats.">
            {CAPABILITIES.map((c) => (
              <GlassSettingsRow key={c.key} label={c.label} description={c.description} control={<GlassSwitch checked={caps[c.key]} onChange={(on) => setCaps((x) => ({ ...x, [c.key]: on }))} />} />
            ))}
          </GlassSettingsSection>
        );
      case 'connectors':
        return (
          <GlassSettingsSection title="Connected apps">
            {CONNECTORS.map((c) => (
              <GlassSettingsRow
                key={c.key}
                icon={<Icon name="grid" />}
                label={c.label}
                description={connectors[c.key] ? `Connected · ${c.description}` : c.description}
                control={button(connectors[c.key] ? 'Disconnect' : 'Connect', { onClick: () => setConnectors((x) => ({ ...x, [c.key]: !x[c.key] })) })}
              />
            ))}
          </GlassSettingsSection>
        );
      case 'shortcuts':
        return (
          <GlassSettingsSection>
            {SHORTCUTS.map((s) => (
              <GlassSettingsRow key={s.label} label={s.label} control={<GlassKbd keys={s.keys} />} />
            ))}
          </GlassSettingsSection>
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full" style={{ maxWidth: p.phone ? 390 : 1040, height: 620 }}>
      <Surface radius={24} className="h-full p-2" style={chatSolidVars(CHAT_THEME.page)}>
        <GlassSettingsLayout
          {...pickGlass(p)}
          radius={p.radius}
          sections={sections}
          value={section}
          onChange={setSection}
          search={p.search}
          heading={p.heading ? undefined : false}
          navWidth={p.navWidth}
          className="text-white"
        >
          {content}
        </GlassSettingsLayout>
      </Surface>
    </div>
  );
}
