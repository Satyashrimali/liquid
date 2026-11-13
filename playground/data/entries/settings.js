import { CalloutDemo } from '../../demos/CalloutDemo';
import { ChoiceCardsDemo } from '../../demos/ChoiceCardsDemo';
import { KbdDemo } from '../../demos/KbdDemo';
import { SettingsLayoutDemo } from '../../demos/SettingsLayoutDemo';
import { SettingsRowDemo } from '../../demos/SettingsRowDemo';
import { SettingsSectionDemo } from '../../demos/SettingsSectionDemo';
import { imp, jsx } from '../../lib/codegen';
import { GLASS_PROPS, glassControls, glassValues, pickGlass } from '../glass';

/* Settings and profile pages (step 3). */

export const SETTINGS_LAYOUT_ENTRY = {
  slug: 'glass-settings-layout',
  name: 'Glass Settings Layout',
  tagline: 'A settings page: sections listed on the left (grouped, with icons and a search box), the open section on the right under its title. When the layout is narrow (a phone, or a small modal) it becomes a list you tap into, with a back button.',
  stageHeight: 'h-[700px]',
  Demo: SettingsLayoutDemo,
  defaults: glassValues({ search: true, heading: true, phone: false, navWidth: 240, radius: 20 }),
  controls: [
    { key: 'search', label: 'Search box', type: 'toggle' },
    { key: 'heading', label: 'Section heading', type: 'toggle' },
    { key: 'phone', label: 'Phone width (390px)', type: 'toggle' },
    { key: 'navWidth', label: 'List width', type: 'range', min: 180, max: 320, step: 1, unit: 'px' },
    { key: 'radius', label: 'List radius', type: 'range', min: 0, max: 32, step: 1, unit: 'px' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassSettingsLayout', 'GlassSettingsSection', 'GlassSettingsRow', 'GlassSwitch') +
    "import { User, Sun, Shield } from 'lucide-react';\n\n" +
    "const sections = [\n  { title: 'Settings', items: [\n    { value: 'profile', label: 'Profile', icon: <User /> },\n    { value: 'appearance', label: 'Appearance', icon: <Sun />, keywords: 'theme dark light' },\n    { value: 'privacy', label: 'Privacy', icon: <Shield /> },\n  ] },\n];\n\n" +
    jsx(
      'GlassSettingsLayout',
      {
        sections: { raw: 'sections' },
        value: { raw: 'section' },
        onChange: { raw: 'setSection' },
        search: p.search,
        heading: p.heading ? undefined : false,
        navWidth: p.navWidth,
        radius: p.radius,
        ...pickGlass(p),
      },
      "{(section) => section === 'privacy' && (\n    <GlassSettingsSection title=\"Privacy settings\">\n      <GlassSettingsRow label=\"Help improve Aurora\" control={<GlassSwitch />} />\n    </GlassSettingsSection>\n  )}",
      { navWidth: 240, radius: 20 },
    ),
  props: [
    ['sections', '{ title?, items: { value, label, icon?, badge?, keywords? }[] }[]', '[]', 'The list on the left. keywords are extra words the search matches.'],
    ['value / defaultValue / onChange', 'string', 'first item', 'The open section, controlled or not.'],
    ['children', 'ReactNode | (value) => ReactNode', '-', 'The open section’s content.'],
    ['title', 'ReactNode', "'Settings'", 'Above the list.'],
    ['search', 'boolean', 'false', 'A search box that filters the list (labels and keywords).'],
    ['heading', 'ReactNode | false', 'section label', 'Title over the content; false hides it.'],
    ['headerActions', 'ReactNode', '-', 'On the right of the heading.'],
    ['navWidth / contentWidth', 'number', '240 / 720', 'List width, and the max width of the content column.'],
    ['breakpoint', 'number', '640', 'Width of the layout itself (not the window) below which it becomes list → detail.'],
    ['height', 'number | string', "'100%'", 'Fills its parent by default.'],
    ['labels', 'object', '-', 'title, search, back, noResults, nav.'],
    ['classNames', 'object', '-', 'root, nav, navHeader, search, content, heading, back.'],
    ...GLASS_PROPS,
  ],
};

export const SETTINGS_SECTION_ENTRY = {
  slug: 'glass-settings-section',
  name: 'Glass Settings Section',
  tagline: 'A titled group of settings with lines between the rows. Flat like most settings pages, or on its own card.',
  Demo: SettingsSectionDemo,
  defaults: glassValues({ title: true, description: true, actions: true, dividers: true, surface: false, radius: 18 }),
  controls: [
    { key: 'title', label: 'Title', type: 'toggle' },
    { key: 'description', label: 'Description', type: 'toggle' },
    { key: 'actions', label: 'Reset button', type: 'toggle' },
    { key: 'dividers', label: 'Dividers', type: 'toggle' },
    { key: 'surface', label: 'On a card', type: 'toggle' },
    { key: 'radius', label: 'Card radius', type: 'range', min: 0, max: 32, step: 1, unit: 'px' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassSettingsSection', 'GlassSettingsRow', 'GlassSwitch') +
    jsx(
      'GlassSettingsSection',
      {
        title: p.title ? 'What Aurora can do' : undefined,
        description: p.description ? 'Turn features on or off for all your chats.' : undefined,
        actions: p.actions ? { raw: '<GlassButton size="sm">Reset</GlassButton>' } : undefined,
        dividers: p.dividers ? undefined : false,
        surface: p.surface,
        radius: p.surface ? p.radius : undefined,
        ...pickGlass(p),
      },
      '<GlassSettingsRow label="Artifacts" description="…" control={<GlassSwitch />} />\n  <GlassSettingsRow label="Code execution" description="…" control={<GlassSwitch />} />',
      { radius: 18 },
    ),
  props: [
    ['title / description', 'ReactNode', '-', 'Heading of the group (names the section for screen readers) and a line under it.'],
    ['actions', 'ReactNode', '-', 'On the right of the title.'],
    ['children', 'ReactNode', '-', 'GlassSettingsRow elements, or anything.'],
    ['dividers', 'boolean', 'true', 'Lines between the rows.'],
    ['surface', 'boolean', 'false', 'Put the rows on a glass card.'],
    ['classNames', 'object', '-', 'root, header, title, description, body.'],
    ...GLASS_PROPS,
  ],
};

export const SETTINGS_ROW_ENTRY = {
  slug: 'glass-settings-row',
  name: 'Glass Settings Row',
  tagline: 'One setting: label and description on the left, its control on the right (switch, select, button) or under them. The text names the control for screen readers. Without a control it becomes a “›” row that opens a sub-page.',
  stageHeight: 'h-[600px]',
  Demo: SettingsRowDemo,
  defaults: { size: 'md', descriptions: true, icons: false, disabled: false },
  controls: [
    { key: 'size', label: 'Size', type: 'select', options: ['sm', 'md', 'lg'] },
    { key: 'descriptions', label: 'Descriptions', type: 'toggle' },
    { key: 'icons', label: 'Icons', type: 'toggle' },
    { key: 'disabled', label: 'First row disabled', type: 'toggle' },
  ],
  code: (p) =>
    imp('GlassSettingsRow', 'GlassSwitch') +
    jsx('GlassSettingsRow', {
      label: 'Artifacts',
      description: p.descriptions ? 'Make documents and apps in a panel next to the chat.' : undefined,
      control: { raw: '<GlassSwitch checked={on} onChange={setOn} />' },
      size: p.size === 'md' ? undefined : p.size,
      disabled: p.disabled || undefined,
    }) +
    '\n\n// A link row to a sub-page\n' +
    jsx('GlassSettingsRow', { label: 'Language', value: 'English', onClick: { raw: 'openLanguage' } }),
  props: [
    ['label / description', 'ReactNode', '-', 'The text on the left. Both are linked to the control (aria-labelledby / aria-describedby) unless it has its own name.'],
    ['control', 'ReactElement', '-', 'The switch, select, button… on the right.'],
    ['stacked', 'boolean', 'false', 'Control under the text, full width: for text fields and cards.'],
    ['icon', 'ReactNode', '-', 'Before the label.'],
    ['onClick / href', '(e) => void / string', '-', 'Without a control: the whole row becomes a “›” link to a sub-page.'],
    ['value', 'ReactNode', '-', 'Muted text before the › of a link row (e.g. “English”).'],
    ['linkAs', 'ElementType', "'a'", 'For href rows, e.g. a router Link (gets `to`).'],
    ['tone', "'negative' | string", '-', 'Colours the label, e.g. for “Delete account”.'],
    ['disabled', 'boolean', 'false', 'Dims the row and disables its control.'],
    ['size', "'sm' | 'md' | 'lg'", "'md'", 'Padding and text size.'],
    ['classNames', 'object', '-', 'root, icon, text, label, description, control, chevron.'],
  ],
};

export const CHOICE_CARDS_ENTRY = {
  slug: 'glass-choice-cards',
  name: 'Glass Choice Cards',
  tagline: 'Pick one option by its picture: preview cards with a label under each, like Light / Match system / Dark. The picked card gets an accent ring and a check; arrow keys move between them.',
  Demo: ChoiceCardsDemo,
  defaults: glassValues({ label: false, descriptions: false, columns: 0, labelPosition: 'below', check: true, size: 'md', aspectRatio: '16 / 10', radius: 16, material: 'solid' }),
  controls: [
    { key: 'label', label: 'Group label', type: 'toggle' },
    { key: 'descriptions', label: 'Descriptions', type: 'toggle' },
    { key: 'columns', label: 'Columns (0 = fit)', type: 'range', min: 0, max: 3, step: 1 },
    { key: 'labelPosition', label: 'Label', type: 'select', options: ['below', 'inside'] },
    { key: 'check', label: 'Check badge', type: 'toggle' },
    { key: 'size', label: 'Size', type: 'select', options: ['sm', 'md', 'lg'] },
    { key: 'aspectRatio', label: 'Preview shape', type: 'select', options: ['16 / 10', '4 / 3', '1 / 1'] },
    { key: 'radius', label: 'Radius', type: 'range', min: 0, max: 28, step: 1, unit: 'px' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassChoiceCards') +
    jsx(
      'GlassChoiceCards',
      {
        label: p.label ? 'Colour mode' : undefined,
        'aria-label': p.label ? undefined : 'Colour mode',
        options: { raw: "[\n    { value: 'light', label: 'Light', preview: <LightPreview /> },\n    { value: 'system', label: 'Match system', preview: <SystemPreview /> },\n    { value: 'dark', label: 'Dark', preview: <DarkPreview /> },\n  ]" },
        value: { raw: 'mode' },
        onChange: { raw: 'setMode' },
        columns: p.columns || undefined,
        labelPosition: p.labelPosition,
        check: p.check ? undefined : false,
        size: p.size,
        aspectRatio: p.aspectRatio,
        radius: p.radius,
        ...pickGlass(p),
      },
      null,
      { labelPosition: 'below', size: 'md', aspectRatio: '16 / 10', radius: 16 },
    ),
  props: [
    ['options', '{ value, label, preview?, description?, disabled? }[]', '[]', 'preview is any node: an image, a mini drawing, a colour swatch.'],
    ['value / defaultValue / onChange', 'string', 'first option', 'Picked value, controlled or not.'],
    ['label / aria-label', 'ReactNode / string', '-', 'Visible group name, or just an accessible one.'],
    ['columns', 'number', 'fit', 'Fixed number of columns; by default as many as fit at minWidth.'],
    ['minWidth', 'number', '150', 'Smallest card width when columns is not set.'],
    ['aspectRatio', 'string', "'16 / 10'", 'Shape of the preview area.'],
    ['labelPosition', "'below' | 'inside'", "'below'", 'Label under the card or inside it.'],
    ['check', 'boolean', 'true', 'Check badge on the picked card.'],
    ['size', "'sm' | 'md' | 'lg'", "'md'", 'Label size and gaps.'],
    ['classNames', 'object', '-', 'root, label, list, option, card, preview, optionLabel, description, check.'],
    ...GLASS_PROPS,
  ],
};

export const CALLOUT_ENTRY = {
  slug: 'glass-callout',
  name: 'Glass Callout',
  tagline: 'A highlighted note in a page: information, success, a warning or a problem, with an icon, a title, an action and a dismiss button.',
  Demo: CalloutDemo,
  defaults: glassValues({ tone: 'warning', appearance: 'soft', title: true, action: true, dismissible: true, size: 'md', radius: 14 }),
  controls: [
    { key: 'tone', label: 'Tone', type: 'select', options: ['info', 'positive', 'warning', 'negative', 'accent', 'neutral'] },
    { key: 'appearance', label: 'Appearance', type: 'select', options: ['soft', 'outline', 'glass'] },
    { key: 'title', label: 'Title', type: 'toggle' },
    { key: 'action', label: 'Action button', type: 'toggle' },
    { key: 'dismissible', label: 'Dismiss button', type: 'toggle' },
    { key: 'size', label: 'Size', type: 'select', options: ['sm', 'md', 'lg'] },
    { key: 'radius', label: 'Radius (glass)', type: 'range', min: 0, max: 28, step: 1, unit: 'px' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassCallout', 'GlassButton') +
    jsx(
      'GlassCallout',
      {
        tone: p.tone,
        appearance: p.appearance,
        title: p.title ? 'You’ve used most of this week’s limit' : undefined,
        action: p.action ? { raw: '<GlassButton size="sm">Upgrade</GlassButton>' } : undefined,
        onDismiss: p.dismissible ? { raw: 'hide' } : undefined,
        size: p.size,
        radius: p.appearance === 'glass' ? p.radius : undefined,
        ...(p.appearance === 'glass' ? pickGlass(p) : {}),
      },
      'It resets on Monday at 09:00.',
      { tone: 'info', appearance: 'soft', size: 'md', radius: 14 },
    ),
  props: [
    ['tone', "'info' | 'positive' | 'warning' | 'negative' | 'accent' | 'neutral' | string", "'info'", 'Colour and icon; any CSS colour works too.'],
    ['title / children', 'ReactNode', '-', 'Bold first line, and the text.'],
    ['icon', 'ReactNode | false', 'tone icon', 'Replace the icon, or false to hide it.'],
    ['action', 'ReactNode', '-', 'A button or link on the right (wraps below when narrow).'],
    ['onDismiss', '() => void', '-', 'Shows a × button.'],
    ['live', 'boolean', 'false', 'Announce it to screen readers when it appears (alert for negative, status otherwise). Leave off for static notes.'],
    ['appearance', "'soft' | 'outline' | 'glass'", "'soft'", 'Tinted fill, tinted border, or a glass surface with a tinted edge.'],
    ['size', "'sm' | 'md' | 'lg'", "'md'", 'Padding and text size.'],
    ['labels', 'object', '-', 'dismiss.'],
    ['classNames', 'object', '-', 'root, icon, body, title, text, action, dismiss.'],
    ...GLASS_PROPS,
  ],
};

export const KBD_ENTRY = {
  slug: 'glass-kbd',
  name: 'Glass Kbd',
  tagline: 'A keyboard shortcut, written the way the person’s computer writes it: keys="mod+shift+," shows ⌘ ⇧ , on a Mac and Ctrl + Shift + , elsewhere. On keycaps or as plain text.',
  Demo: KbdDemo,
  defaults: { keys: 'mod+shift+k', appearance: 'keycap', size: 'lg', platform: 'auto' },
  controls: [
    { key: 'keys', label: 'Keys', type: 'text' },
    { key: 'appearance', label: 'Appearance', type: 'select', options: ['keycap', 'plain'] },
    { key: 'size', label: 'Size', type: 'select', options: ['sm', 'md', 'lg'] },
    {
      key: 'platform',
      label: 'Platform',
      type: 'select',
      options: [
        { value: 'auto', label: 'Detect' },
        { value: 'mac', label: 'Mac' },
        { value: 'other', label: 'Windows / Linux' },
      ],
    },
  ],
  code: (p) => imp('GlassKbd') + jsx('GlassKbd', { keys: p.keys, appearance: p.appearance === 'keycap' ? undefined : p.appearance, size: p.size === 'md' ? undefined : p.size, mac: p.platform === 'auto' ? undefined : p.platform === 'mac' }),
  props: [
    ['keys', 'string | string[]', '-', "'mod+k', 'shift+enter', ['ctrl', 'alt', 'del']. mod = ⌘ on Mac, Ctrl elsewhere. Or pass children."],
    ['appearance', "'keycap' | 'plain'", "'keycap'", 'Each key on a keycap, or muted text.'],
    ['mac', 'boolean', 'detect', 'Force Mac or Windows / Linux key names.'],
    ['size', "'sm' | 'md' | 'lg'", "'md'", 'Keycap size.'],
    ['formatShortcut(keys, mac)', 'function', '-', "Also exported: 'mod+shift+k' → ['⌘', '⇧', 'K']."],
    ['classNames', 'object', '-', 'root, key, separator.'],
  ],
};
