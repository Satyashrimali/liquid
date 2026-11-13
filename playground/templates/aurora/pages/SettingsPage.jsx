import { useNavigate, useParams } from 'react-router';
import {
  Avatar,
  Button,
  Callout,
  ChoiceCards,
  GlassKbd,
  GlassSwitch,
  Progress,
  Select,
  SettingsLayout,
  SettingsRow,
  SettingsSection,
  TextField,
  toast,
} from '../../../../src';
import { Icon } from '../../../ui/Icon';
import { ThemePreview } from '../../../ui/ThemePreview';
import { APP, BASE } from '../auroraData';
import { useAurora } from '../auroraStore';

const SECTIONS = [
  {
    title: 'Settings',
    items: [
      { value: 'profile', label: 'Profile', icon: <Icon name="user" />, keywords: 'name preferences work' },
      { value: 'appearance', label: 'Appearance', icon: <Icon name="sun" />, keywords: 'theme dark light font' },
      { value: 'capabilities', label: 'Capabilities', icon: <Icon name="sparkle" />, keywords: 'memory search artifacts code' },
      { value: 'privacy', label: 'Privacy', icon: <Icon name="eye" />, keywords: 'export data delete' },
      { value: 'usage', label: 'Usage', icon: <Icon name="usage" />, keywords: 'limits plan' },
    ],
  },
  { title: 'Help', items: [{ value: 'shortcuts', label: 'Keyboard shortcuts', icon: <Icon name="code" />, keywords: 'keys hotkeys' }] },
];

const CAPS = [
  { key: 'search', label: 'Search and reference chats', description: 'Let Aurora look through your past chats for relevant details.' },
  { key: 'memory', label: 'Memory from chat history', description: 'Remember context from your chats to make new ones more useful.' },
  { key: 'artifacts', label: 'Artifacts', description: 'Make documents in a panel next to the chat.' },
  { key: 'code', label: 'Code execution', description: 'Run code to analyse files and make charts.' },
];

const SHORTCUTS = [
  ['Search chats', 'mod+k'],
  ['Send a message', 'enter'],
  ['New line', 'shift+enter'],
  ['Close a window', 'esc'],
];

/**
 * Settings, saved in the store. Solid content on the page; the section list is glass.
 * Section = the URL (`/app/settings/appearance`), so the back button and links work.
 */
export function SettingsPage() {
  const { section = 'profile' } = useParams();
  const navigate = useNavigate();
  const { state, dispatch } = useAurora();
  const s = state.settings;
  const set = (patch) => dispatch({ type: 'setSettings', patch });

  const content = (v) => {
    switch (v) {
      case 'profile':
        return (
          <SettingsSection>
            <SettingsRow label="Photo" description="Shown in the sidebar." control={<Avatar name={state.user.name} size="lg" />} />
            <SettingsRow stacked label="Full name" control={<TextField value={state.user.name} readOnly className="w-full" />} />
            <SettingsRow label="Email" description={state.user.email} control={<Button size="sm" onClick={() => toast.info('Not part of this template')}>Change</Button>} />
            <SettingsRow label="Language" control={<Select options={['English', 'Español', 'Français', 'Deutsch', '日本語']} value={s.language} onChange={(language) => set({ language })} className="w-44" />} />
          </SettingsSection>
        );
      case 'appearance':
        return (
          <>
            <SettingsSection title="Colour mode" description="This template is designed in dark; the choice is saved for you.">
              <ChoiceCards
                aria-label="Colour mode"
                className="py-3"
                value={s.theme}
                onChange={(theme) => set({ theme })}
                options={[
                  { value: 'light', label: 'Light', preview: <ThemePreview mode="light" /> },
                  { value: 'system', label: 'Match system', preview: <ThemePreview mode="system" /> },
                  { value: 'dark', label: 'Dark', preview: <ThemePreview mode="dark" /> },
                ]}
              />
            </SettingsSection>
            <SettingsSection title="Text">
              <SettingsRow
                label="Chat font"
                description="Used for messages and replies."
                control={
                  <Select
                    options={[
                      { value: 'default', label: 'Default' },
                      { value: 'system', label: 'Match system' },
                      { value: 'dyslexic', label: 'Dyslexia-friendly' },
                    ]}
                    value={s.font}
                    onChange={(font) => set({ font })}
                    className="w-48"
                  />
                }
              />
            </SettingsSection>
          </>
        );
      case 'capabilities':
        return (
          <SettingsSection title="What Aurora can do" description="Turn features on or off for all your chats.">
            {CAPS.map((c) => (
              <SettingsRow key={c.key} label={c.label} description={c.description} control={<GlassSwitch checked={s.caps[c.key]} onChange={(on) => set({ caps: { [c.key]: on } })} />} />
            ))}
          </SettingsSection>
        );
      case 'privacy':
        return (
          <>
            <Callout tone="info" title="Your data stays in this browser">
              This template saves your chats and settings in local storage only. Nothing is sent anywhere.
            </Callout>
            <SettingsSection title="Privacy settings">
              <SettingsRow label="Help improve Aurora" description="Allow your chats to be used to improve models." control={<GlassSwitch checked={s.improve} onChange={(improve) => set({ improve })} />} />
              <SettingsRow
                label="Export data"
                description="Download your chats as a JSON file."
                control={
                  <Button
                    size="sm"
                    onClick={() => {
                      const url = URL.createObjectURL(new Blob([JSON.stringify(state.chats, null, 2)], { type: 'application/json' }));
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = 'aurora-chats.json';
                      a.click();
                      setTimeout(() => URL.revokeObjectURL(url), 1000);
                    }}
                  >
                    Export
                  </Button>
                }
              />
              <SettingsRow
                label="Reset the demo"
                tone="negative"
                description="Bring back the sample chats and projects."
                control={
                  <Button
                    size="sm"
                    onClick={() => {
                      dispatch({ type: 'reset' });
                      toast.success('Demo reset');
                      navigate(APP);
                    }}
                  >
                    Reset
                  </Button>
                }
              />
              <SettingsRow
                label="Log out"
                control={
                  <Button
                    size="sm"
                    onClick={() => {
                      dispatch({ type: 'signOut' });
                      navigate(`${BASE}/login`);
                    }}
                  >
                    Log out
                  </Button>
                }
              />
            </SettingsSection>
          </>
        );
      case 'usage': {
        const used = Math.min(95, 10 + state.chats.reduce((n, c) => n + c.messages.length, 0) * 3);
        return (
          <>
            {used > 75 && (
              <Callout tone="warning" title="You’ve used most of this week’s limit" action={<Button size="sm">Upgrade</Button>}>
                It resets on Monday.
              </Callout>
            )}
            <SettingsSection title="Plan usage" description={`${state.user.plan} · grows as you chat`}>
              <div className="py-3">
                <Progress label="Current session" value={Math.round(used / 2)} showValue />
              </div>
              <div className="py-3">
                <Progress label="This week" value={used} showValue tone={used > 75 ? 'warning' : 'accent'} />
              </div>
            </SettingsSection>
          </>
        );
      }
      case 'shortcuts':
        return (
          <SettingsSection>
            {SHORTCUTS.map(([label, keys]) => (
              <SettingsRow key={label} label={label} control={<GlassKbd keys={keys} />} />
            ))}
          </SettingsSection>
        );
      default:
        return null;
    }
  };

  return (
    <div className="h-full p-2">
      <SettingsLayout
        sections={SECTIONS}
        value={section}
        onChange={(v) => navigate(`${APP}/settings/${v}`)}
        search
        material="glass"
        className="text-[#f5f4ef]"
      >
        {content}
      </SettingsLayout>
    </div>
  );
}
