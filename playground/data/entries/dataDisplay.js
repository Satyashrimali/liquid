import { AccordionDemo } from '../../demos/AccordionDemo';
import { AvatarDemo } from '../../demos/AvatarDemo';
import { AvatarGroupDemo } from '../../demos/AvatarGroupDemo';
import { BadgeDemo } from '../../demos/BadgeDemo';
import { BarListDemo } from '../../demos/BarListDemo';
import { DescriptionListDemo } from '../../demos/DescriptionListDemo';
import { ListDemo } from '../../demos/ListDemo';
import { ProgressDemo } from '../../demos/ProgressDemo';
import { ProgressRingDemo } from '../../demos/ProgressRingDemo';
import { TimelineDemo } from '../../demos/TimelineDemo';
import { imp, jsx } from '../../lib/codegen';
import { GLASS_PROPS, glassControls, glassValues, pickGlass } from '../glass';

const TONES = ['neutral', 'accent', 'positive', 'negative', 'warning', 'info'];
const TONE_ROW = ['tone', "'neutral' | 'accent' | 'positive' | 'negative' | 'warning' | 'info' | CSS colour", '', 'Named tone or any colour. Tones map to --lg-accent, --lg-positive, --lg-negative, --lg-warning, --lg-info.'];
const SURFACE_GLASS = (def) => [['surface', 'boolean', String(def), 'Sit on its own glass. Off by default so it can go inside a card without glass-in-glass.'], ...GLASS_PROPS.map((r) => [r[0], r[1], r[2], `${r[3]} (when surface is on)`])];
const glassIf = (on, p) => (on ? pickGlass(p) : {});

export const BADGE_ENTRY = {
  slug: 'glass-badge',
  name: 'Glass Badge',
  group: 'Data Display',
  tagline: 'Small label for status, counts and tags. Six tones or any colour; soft, solid, outline or a tiny liquid-glass capsule. Add a dot, a pulse for live states, an icon, or a remove button for filter chips.',
  Demo: BadgeDemo,
  defaults: glassValues({ label: 'Shipped', tone: 'positive', appearance: 'soft', size: 'md', shape: 'pill', dot: true, pulse: false, icon: false, removable: true }),
  controls: [
    { key: 'label', label: 'Label', type: 'text' },
    { key: 'tone', label: 'Tone', type: 'select', options: TONES },
    { key: 'appearance', label: 'Appearance', type: 'select', options: ['soft', 'solid', 'outline', 'glass'] },
    { key: 'size', label: 'Size', type: 'select', options: ['sm', 'md', 'lg'] },
    { key: 'shape', label: 'Shape', type: 'select', options: ['pill', 'rounded'] },
    { key: 'dot', label: 'Dot', type: 'toggle' },
    { key: 'pulse', label: 'Pulse (live)', type: 'toggle' },
    { key: 'icon', label: 'Icon', type: 'toggle' },
    { key: 'removable', label: 'Removable tags', type: 'toggle' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassBadge') +
    jsx(
      'GlassBadge',
      { tone: p.tone, appearance: p.appearance, size: p.size, shape: p.shape, dot: p.dot, pulse: p.pulse, icon: p.icon ? { raw: '<Check size="1em" />' } : undefined, ...glassIf(p.appearance === 'glass', p) },
      p.label,
      { tone: 'neutral', appearance: 'soft', size: 'md', shape: 'pill', dot: false, pulse: false },
    ) +
    (p.removable ? `\n\n// Removable tag / filter chip\n<GlassBadge tone="accent" onRemove={() => removeTag('React')}>React</GlassBadge>` : ''),
  props: [
    ['children', 'ReactNode', '-', 'The text or number.'],
    TONE_ROW.map((v, i) => (i === 2 ? "'neutral'" : v)),
    ['appearance', "'soft' | 'solid' | 'outline' | 'glass'", "'soft'", 'Tinted fill, solid colour, outline, or a small liquid-glass capsule.'],
    ['size', "'sm' | 'md' | 'lg'", "'md'", '20 / 24 / 32 px tall.'],
    ['shape', "'pill' | 'rounded'", "'pill'", 'Fully round or slightly rounded corners.'],
    ['dot / pulse', 'boolean', 'false', 'Coloured dot before the text; pulse animates it for live states.'],
    ['icon', 'ReactNode', '-', 'Icon before the text.'],
    ['onRemove / removeLabel', '(e) => void / string', "- / 'Remove'", 'Adds a small remove button (tags, filter chips).'],
    ['as', 'ElementType', "'span'", 'Render as a link or button.'],
    ...GLASS_PROPS.map((r) => [r[0], r[1], r[2], `${r[3]} (appearance="glass")`]),
  ],
};

export const AVATAR_ENTRY = {
  slug: 'glass-avatar',
  name: 'Glass Avatar',
  group: 'Data Display',
  tagline: 'Photo, initials or icon for a person or thing. Without a photo — or if it fails to load — it shows initials on a colour picked from the name, so the same person always gets the same colour. Status dot, ring and corner badge built in.',
  Demo: AvatarDemo,
  defaults: glassValues({ name: 'Maya Okafor', source: 'initials', size: 'xl', shape: 'circle', appearance: 'gradient', status: 'online', ring: false, badge: false, thickness: 14, refraction: 45 }),
  controls: [
    { key: 'name', label: 'Name', type: 'text' },
    {
      key: 'source',
      label: 'Source',
      type: 'select',
      options: [
        { value: 'initials', label: 'Initials' },
        { value: 'photo', label: 'Photo' },
        { value: 'broken', label: 'Broken URL' },
        { value: 'icon', label: 'Icon' },
      ],
    },
    { key: 'size', label: 'Size', type: 'select', options: ['xs', 'sm', 'md', 'lg', 'xl', '2xl'] },
    { key: 'shape', label: 'Shape', type: 'select', options: ['circle', 'rounded', 'square'] },
    { key: 'appearance', label: 'Background', type: 'select', options: ['gradient', 'soft', 'glass'] },
    { key: 'status', label: 'Status', type: 'select', options: ['none', 'online', 'away', 'busy', 'offline'] },
    { key: 'ring', label: 'Ring', type: 'toggle' },
    { key: 'badge', label: 'Corner badge', type: 'toggle' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassAvatar') +
    jsx(
      'GlassAvatar',
      {
        src: p.source === 'photo' ? '/people/maya.jpg' : undefined,
        name: p.source === 'icon' ? undefined : p.name,
        icon: p.source === 'icon' ? { raw: '<User size="1em" />' } : undefined,
        size: p.size,
        shape: p.shape,
        appearance: p.appearance,
        status: p.status === 'none' ? undefined : p.status,
        ring: p.ring,
        badge: p.badge ? { raw: '<GlassBadge tone="negative" appearance="solid" size="sm">3</GlassBadge>' } : undefined,
        ...glassIf(p.appearance === 'glass', p),
      },
      null,
      { size: 'md', shape: 'circle', appearance: 'gradient', ring: false, thickness: 14, refraction: 45 },
    ),
  props: [
    ['src', 'string', '-', 'Photo URL. Falls back to initials if it fails to load.'],
    ['name', 'string', '-', 'Gives the initials, the background colour and the alt text.'],
    ['alt', 'string', 'name', 'Alt text / accessible name.'],
    ['icon', 'ReactNode', '-', 'Shown when there is no photo and no name.'],
    ['children', 'ReactNode', '-', 'Replace the initials with anything (e.g. “+3”).'],
    ['size', "'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | number", "'md'", '24 / 32 / 40 / 56 / 72 / 96 px.'],
    ['shape', "'circle' | 'rounded' | 'square'", "'circle'", 'Corner shape.'],
    ['appearance', "'gradient' | 'soft' | 'glass'", "'gradient'", 'Background behind initials or icon.'],
    ['color', 'string', '-', 'Fixed background colour instead of the name colour.'],
    ['status / statusLabel', "'online' | 'away' | 'busy' | 'offline' | CSS colour", '-', 'Dot in the corner, with an accessible label.'],
    ['statusPosition', "'bottom-right' | 'top-right'", "'bottom-right'", 'Where the dot sits.'],
    ['ring', 'boolean | string', 'false', 'Outline ring (--lg-avatar-ring), or a colour.'],
    ['badge', 'ReactNode', '-', 'Pinned to the top-right (a count, an icon).'],
    ['as', 'ElementType', "'span'", 'Render as a button or link.'],
    ...GLASS_PROPS.map((r) => [r[0], r[1], r[2], `${r[3]} (appearance="glass")`]),
  ],
};

export const AVATAR_GROUP_ENTRY = {
  slug: 'glass-avatar-group',
  name: 'Glass Avatar Group',
  group: 'Data Display',
  tagline: 'Overlapping stack of avatars with “+N” for the rest. Control the overlap, spread them out on hover, and make each avatar and the “+N” clickable.',
  Demo: AvatarGroupDemo,
  defaults: glassValues({ count: 8, max: 4, size: 'md', overlap: 0.28, spreadOnHover: true, ring: true, shape: 'circle', appearance: 'gradient', status: false, clickable: true }),
  controls: [
    { key: 'count', label: 'People', type: 'range', min: 1, max: 10, step: 1 },
    { key: 'max', label: 'Max shown', type: 'range', min: 1, max: 10, step: 1 },
    { key: 'size', label: 'Size', type: 'select', options: ['xs', 'sm', 'md', 'lg', 'xl'] },
    { key: 'overlap', label: 'Overlap', type: 'range', min: 0, max: 0.7, step: 0.01 },
    { key: 'spreadOnHover', label: 'Spread on hover', type: 'toggle' },
    { key: 'ring', label: 'Ring', type: 'toggle' },
    { key: 'shape', label: 'Shape', type: 'select', options: ['circle', 'rounded', 'square'] },
    { key: 'appearance', label: 'Background', type: 'select', options: ['gradient', 'soft', 'glass'] },
    { key: 'status', label: 'Status dots', type: 'toggle' },
    { key: 'clickable', label: 'Clickable', type: 'toggle' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassAvatarGroup') +
    jsx(
      'GlassAvatarGroup',
      {
        items: { raw: "[{ name: 'Ava Chen', src: '/ava.jpg' }, { name: 'Liam Patel' }, /* … */]" },
        max: p.max,
        size: p.size,
        overlap: p.overlap,
        spreadOnHover: p.spreadOnHover,
        ring: p.ring ? undefined : { raw: 'false' },
        shape: p.shape,
        appearance: p.appearance,
        onItemClick: p.clickable ? { raw: '(person) => openProfile(person)' } : undefined,
        onMoreClick: p.clickable ? { raw: '(hidden) => showAll(hidden)' } : undefined,
        ...glassIf(p.appearance === 'glass', p),
      },
      null,
      { max: 4, size: 'md', overlap: 0.28, spreadOnHover: false, shape: 'circle', appearance: 'gradient' },
    ),
  props: [
    ['items', '{ src?, name?, alt?, status?, color?, icon?, key? }[]', '-', 'The people. Each item takes any GlassAvatar prop.'],
    ['max', 'number', '4', 'Avatars shown before “+N”.'],
    ['size', "'xs' … 'xl' | number", "'md'", 'Avatar size.'],
    ['overlap', 'number', '0.28', 'Share of each avatar tucked under the next (0–0.7).'],
    ['spreadOnHover', 'boolean', 'false', 'Fan the stack out on hover.'],
    ['ring', 'boolean | string', 'true', 'Separating ring; a string sets its colour.'],
    ['shape / appearance', '', "'circle' / 'gradient'", 'Passed to every avatar.'],
    ['renderMore', '(count, hiddenItems) => ReactNode', '-', 'Custom “+N”.'],
    ['moreLabel', '(n) => string', "'n more'", 'Accessible name of “+N”.'],
    ['onItemClick', '(item, index, event) => void', '-', 'Makes avatars buttons.'],
    ['onMoreClick', '(hiddenItems, event) => void', '-', 'Makes “+N” a button.'],
    ...GLASS_PROPS.map((r) => [r[0], r[1], r[2], `${r[3]} (appearance="glass")`]),
  ],
};

export const PROGRESS_ENTRY = {
  slug: 'glass-progress',
  name: 'Glass Progress',
  group: 'Data Display',
  tagline: 'Progress bar for uploads, quotas and goals — with a label and value, any tone, stacked segments (like a storage bar), an indeterminate sweep, or a liquid-glass track.',
  Demo: ProgressDemo,
  defaults: glassValues({ width: 420, value: 64, label: '82 GB of 128 GB used', showValue: true, tone: 'accent', size: 'md', appearance: 'flat', indeterminate: false, segments: false, thickness: 8, refraction: 40 }),
  controls: [
    { key: 'width', label: 'Card width', type: 'range', min: 240, max: 640, step: 1, unit: 'px' },
    { key: 'value', label: 'Value', type: 'range', min: 0, max: 100, step: 1 },
    { key: 'label', label: 'Label', type: 'text' },
    { key: 'showValue', label: 'Show value', type: 'toggle' },
    { key: 'tone', label: 'Tone', type: 'select', options: TONES },
    { key: 'size', label: 'Size', type: 'select', options: ['xs', 'sm', 'md', 'lg', 'xl'] },
    { key: 'appearance', label: 'Track', type: 'select', options: ['flat', 'glass'] },
    { key: 'indeterminate', label: 'Indeterminate', type: 'toggle' },
    { key: 'segments', label: 'Segments', type: 'toggle' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassProgress') +
    jsx(
      'GlassProgress',
      {
        value: p.indeterminate ? undefined : p.segments ? undefined : p.value,
        segments: p.segments ? { raw: "[\n    { label: 'Photos', value: 38, tone: 'accent' },\n    { label: 'Apps', value: 22, tone: 'warning' },\n    { label: 'Messages', value: 9, tone: 'positive' },\n  ]" } : undefined,
        indeterminate: p.indeterminate,
        label: p.label || undefined,
        showValue: p.showValue,
        tone: p.tone,
        size: p.size,
        appearance: p.appearance,
        ...glassIf(p.appearance === 'glass', p),
      },
      null,
      { indeterminate: false, showValue: false, tone: 'accent', size: 'md', appearance: 'flat', thickness: 8, refraction: 40 },
    ),
  props: [
    ['value', 'number', '-', 'Current amount. Leave it out for an indeterminate bar.'],
    ['min / max', 'number', '0 / 100', 'Range.'],
    ['label', 'ReactNode', '-', 'Text above the bar; also its accessible name.'],
    ['showValue', 'boolean', 'false', 'Value text above the bar, right-aligned.'],
    ['format', '(value, max, min) => ReactNode', 'percent', "e.g. v => `${v} GB`."],
    TONE_ROW.map((v, i) => (i === 2 ? "'accent'" : v)),
    ['trackColor', 'string', '--lg-track', 'Track colour.'],
    ['size', "'xs' | 'sm' | 'md' | 'lg' | 'xl' | number", "'md'", 'Bar height: 3 / 5 / 8 / 12 / 18 px.'],
    ['indeterminate', 'boolean', 'auto', 'Endless sweep while the amount is unknown.'],
    ['segments', '{ value, tone?, label? }[]', '-', 'Stacked parts (storage by category).'],
    ['appearance', "'flat' | 'glass'", "'flat'", 'glass makes the track a liquid-glass capsule (best at lg / xl).'],
    ['classNames', 'object', '-', 'header, label, value, track, fill.'],
    ...GLASS_PROPS.map((r) => [r[0], r[1], r[2], `${r[3]} (appearance="glass")`]),
  ],
};

export const PROGRESS_RING_ENTRY = {
  slug: 'glass-progress-ring',
  name: 'Glass Progress Ring',
  group: 'Data Display',
  tagline: 'Circular progress for goals, scores and activity rings. Shows the percentage by default — or put anything in the middle. Can sit on a round glass disc.',
  Demo: ProgressRingDemo,
  defaults: glassValues({ value: 86, size: 140, strokeWidth: 14, tone: 'negative', roundCaps: true, showValue: true, label: 'Exercise', surface: true, companions: true, thickness: 22, refraction: 45 }),
  controls: [
    { key: 'value', label: 'Value', type: 'range', min: 0, max: 100, step: 1 },
    { key: 'size', label: 'Size', type: 'range', min: 48, max: 220, step: 1, unit: 'px' },
    { key: 'strokeWidth', label: 'Ring width', type: 'range', min: 2, max: 30, step: 1, unit: 'px' },
    { key: 'tone', label: 'Tone', type: 'select', options: TONES },
    { key: 'label', label: 'Label', type: 'text' },
    { key: 'roundCaps', label: 'Round caps', type: 'toggle' },
    { key: 'showValue', label: 'Show value', type: 'toggle' },
    { key: 'surface', label: 'Glass disc', type: 'toggle' },
    { key: 'companions', label: 'Show 3 rings', type: 'toggle' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassProgressRing') +
    jsx(
      'GlassProgressRing',
      { value: p.value, size: p.size, strokeWidth: p.strokeWidth, tone: p.tone, label: p.label || undefined, roundCaps: p.roundCaps, showValue: p.showValue, surface: p.surface, ...glassIf(p.surface, p) },
      null,
      { size: 96, strokeWidth: 10, tone: 'accent', roundCaps: true, showValue: true, surface: false },
    ),
  props: [
    ['value', 'number', '0', 'Current amount.'],
    ['min / max', 'number', '0 / 100', 'Range.'],
    ['size', 'number', '96', 'Diameter in px.'],
    ['strokeWidth', 'number', '10', 'Ring width in px.'],
    TONE_ROW.map((v, i) => (i === 2 ? "'accent'" : v)),
    ['trackColor', 'string', '--lg-track', 'Track colour.'],
    ['roundCaps', 'boolean', 'true', 'Rounded ends.'],
    ['showValue', 'boolean', 'true', 'Percentage in the middle.'],
    ['format', '(value, max, min) => ReactNode', 'percent', 'Centre text.'],
    ['label', 'ReactNode', '-', 'Small text under the value.'],
    ['children', 'ReactNode', '-', 'Replaces the centre content (icon, avatar, custom text).'],
    ['surface', 'boolean', 'false', 'Round glass disc behind the ring.'],
    ['classNames', 'object', '-', 'svg, track, indicator, center, value, label.'],
    ...GLASS_PROPS.map((r) => [r[0], r[1], r[2], `${r[3]} (surface)`]),
  ],
};

export const LIST_ENTRY = {
  slug: 'glass-list',
  name: 'Glass List',
  group: 'Data Display',
  tagline: 'iOS-style rows on glass: leading icon or avatar, title, subtitle, trailing value or badge, and a chevron when the row is clickable. Inset dividers start after the icon, like Settings. Rows can be buttons or router links.',
  Demo: ListDemo,
  defaults: glassValues({ width: 400, radius: 26, count: 6, title: true, icons: true, subtitles: true, dividers: 'inset', density: 'normal', chevron: 'auto', clickable: true, footer: false }),
  controls: [
    { key: 'width', label: 'Width', type: 'range', min: 260, max: 640, step: 1, unit: 'px' },
    { key: 'radius', label: 'Radius', type: 'range', min: 0, max: 40, step: 1, unit: 'px' },
    { key: 'count', label: 'Rows', type: 'range', min: 0, max: 6, step: 1 },
    { key: 'dividers', label: 'Dividers', type: 'select', options: ['inset', 'full', 'none'] },
    { key: 'density', label: 'Density', type: 'select', options: ['compact', 'normal', 'comfortable'] },
    { key: 'chevron', label: 'Chevron', type: 'select', options: ['auto', 'on', 'off'] },
    { key: 'title', label: 'Title', type: 'toggle' },
    { key: 'icons', label: 'Leading icons', type: 'toggle' },
    { key: 'subtitles', label: 'Subtitles', type: 'toggle' },
    { key: 'clickable', label: 'Clickable', type: 'toggle' },
    { key: 'footer', label: 'Footer', type: 'toggle' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassList') +
    jsx(
      'GlassList',
      {
        title: p.title ? 'Settings' : undefined,
        items: { raw: "[\n    { id: 'wifi', leading: <WifiTile />, title: 'Wi-Fi', subtitle: 'Connected', trailing: 'Home' },\n    { id: 'bell', leading: <BellTile />, title: 'Notifications', trailing: <GlassBadge tone=\"negative\" appearance=\"solid\">3</GlassBadge> },\n  ]" },
        onItemClick: p.clickable ? { raw: '(item) => open(item.id)' } : undefined,
        dividers: p.dividers,
        density: p.density,
        showChevron: p.chevron === 'auto' ? undefined : { raw: String(p.chevron === 'on') },
        footer: p.footer ? 'Changes apply right away.' : undefined,
        radius: p.radius,
        ...pickGlass(p),
      },
      null,
      { dividers: 'inset', density: 'normal', radius: 28 },
    ),
  props: [
    ['items', '{ id?, leading?, title, subtitle?, trailing?, onClick?, href?, disabled?, selected?, tone? }[]', '-', 'The rows.'],
    ['onItemClick', '(item, event) => void', '-', 'Makes every row a button.'],
    ['renderItem', '(item, ctx) => ReactNode', '-', 'Replace a row’s inner layout.'],
    ['linkAs', 'ElementType', "'a'", 'Router Link for rows with href (receives to).'],
    ['title / description', 'ReactNode', '-', 'Heading above the rows.'],
    ['footer', 'ReactNode', '-', 'Note under the rows.'],
    ['dividers', "'inset' | 'full' | 'none'", "'inset'", 'Inset dividers start after the leading content.'],
    ['density', "'compact' | 'normal' | 'comfortable'", "'normal'", 'Row height.'],
    ['showChevron', 'boolean', 'auto', 'Defaults to on for clickable rows.'],
    ['empty', 'ReactNode', "'Nothing here yet'", 'Shown with no items.'],
    ['surface', 'boolean', 'true', 'Own glass. Turn off to put the list inside a card.'],
    ['classNames', 'object', '-', 'header, title, description, list, item, row, leading, content, text, itemTitle, subtitle, trailing, chevron, footer, empty.'],
    ...GLASS_PROPS,
  ],
};

export const DESCRIPTION_LIST_ENTRY = {
  slug: 'glass-description-list',
  name: 'Glass Description List',
  group: 'Data Display',
  tagline: 'Label → value details for order summaries, specs and account pages. Rows, stacked, or a multi-column grid; hints under values; colour a value with a tone. Semantic <dl>.',
  Demo: DescriptionListDemo,
  defaults: glassValues({ width: 440, layout: 'rows', columns: 2, dividers: true, valueAlign: 'right', size: 'md', surface: false }),
  controls: [
    { key: 'width', label: 'Width', type: 'range', min: 260, max: 720, step: 1, unit: 'px' },
    { key: 'layout', label: 'Layout', type: 'select', options: ['rows', 'stacked', 'grid'] },
    { key: 'columns', label: 'Grid columns', type: 'range', min: 1, max: 4, step: 1 },
    { key: 'valueAlign', label: 'Value align (rows)', type: 'select', options: ['right', 'left'] },
    { key: 'size', label: 'Size', type: 'select', options: ['sm', 'md', 'lg'] },
    { key: 'dividers', label: 'Dividers', type: 'toggle' },
    { key: 'surface', label: 'Own glass (no card)', type: 'toggle' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassDescriptionList') +
    jsx(
      'GlassDescriptionList',
      {
        items: { raw: "[\n    { label: 'Order', value: '#LQ-20931' },\n    { label: 'Shipping', value: 'Express', hint: 'Arrives Thu, Nov 6' },\n    { label: 'Total', value: '$248.00', tone: 'var(--lg-positive)' },\n  ]" },
        layout: p.layout,
        columns: p.layout === 'grid' ? p.columns : undefined,
        dividers: p.dividers ? undefined : { raw: 'false' },
        valueAlign: p.layout === 'rows' ? p.valueAlign : undefined,
        size: p.size,
        surface: p.surface,
        ...glassIf(p.surface, p),
      },
      null,
      { layout: 'rows', valueAlign: 'right', size: 'md', surface: false },
    ),
  props: [
    ['items', '{ label, value, hint?, span?, tone? }[]', '-', 'The pairs. span covers several grid columns.'],
    ['layout', "'rows' | 'stacked' | 'grid'", "'rows'", 'Label beside value, above it, or stacked in columns.'],
    ['columns', 'number', '2', 'Columns for the grid layout.'],
    ['dividers', 'boolean', 'true', 'Hairlines between rows.'],
    ['labelWidth', 'number | string', '-', 'Fixed label column (rows layout).'],
    ['valueAlign', "'right' | 'left'", "'right'", 'Value alignment (rows layout).'],
    ['size', "'sm' | 'md' | 'lg'", "'md'", 'Text size and spacing.'],
    ['title', 'ReactNode', '-', 'Heading above the list.'],
    ['classNames', 'object', '-', 'title, list, item, label, value, hint.'],
    ...SURFACE_GLASS(false),
  ],
};

export const TIMELINE_ENTRY = {
  slug: 'glass-timeline',
  name: 'Glass Timeline',
  group: 'Data Display',
  tagline: 'Vertical timeline for activity feeds, order tracking and changelogs. Dots or icon markers in any tone, pending steps with a dashed line, time above or in its own column, and any extra content under an event.',
  Demo: TimelineDemo,
  defaults: glassValues({ width: 440, icons: true, timePosition: 'top', markerSize: 12, lineStyle: 'solid', tone: 'per item', pending: true, extra: true }),
  controls: [
    { key: 'width', label: 'Card width', type: 'range', min: 280, max: 640, step: 1, unit: 'px' },
    { key: 'icons', label: 'Icon markers', type: 'toggle' },
    { key: 'timePosition', label: 'Time', type: 'select', options: ['top', 'side'] },
    { key: 'markerSize', label: 'Marker size', type: 'range', min: 6, max: 20, step: 1, unit: 'px' },
    { key: 'lineStyle', label: 'Line', type: 'select', options: ['solid', 'dashed'] },
    { key: 'tone', label: 'Tone', type: 'select', options: ['per item', ...TONES] },
    { key: 'pending', label: 'Pending last step', type: 'toggle' },
    { key: 'extra', label: 'Extra content', type: 'toggle' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassTimeline') +
    jsx(
      'GlassTimeline',
      {
        items: { raw: "[\n    { title: 'Order placed', time: 'Nov 4 · 09:12', icon: <Check />, tone: 'positive' },\n    { title: 'In transit', time: 'Nov 5 · 07:05', description: 'Cleared customs.' },\n    { title: 'Out for delivery', time: 'Expected Nov 6', pending: true },\n  ]" },
        timePosition: p.timePosition,
        markerSize: p.markerSize,
        lineStyle: p.lineStyle,
        tone: p.tone === 'per item' ? undefined : p.tone,
      },
      null,
      { timePosition: 'top', markerSize: 12, lineStyle: 'solid', tone: 'accent' },
    ),
  props: [
    ['items', '{ id?, title, time?, description?, icon?, tone?, pending?, content? }[]', '-', 'The events, oldest first (or newest — your order is kept).'],
    ['timePosition', "'top' | 'side'", "'top'", 'Time above the title, or in a left column.'],
    ['timeWidth', 'number | string', '88', 'Width of the side time column.'],
    ['markerSize', 'number', '12', 'Dot size in px. Icon markers are 2.4× bigger.'],
    ['lineStyle', "'solid' | 'dashed'", "'solid'", 'Connector style. Lines leading to pending steps are always dashed.'],
    TONE_ROW.map((v, i) => (i === 2 ? "'accent'" : v)),
    ['classNames', 'object', '-', 'item, marker, line, time, title, description, content.'],
    ...SURFACE_GLASS(false),
  ],
};

export const ACCORDION_ENTRY = {
  slug: 'glass-accordion',
  name: 'Glass Accordion',
  group: 'Data Display',
  tagline: 'Collapsible sections for FAQs, settings and filters, with a smooth height animation. One or many open at a time, chevron or plus indicator, joined on one glass panel or separated into glass cards.',
  Demo: AccordionDemo,
  defaults: glassValues({ width: 500, radius: 26, type: 'single', collapsible: true, indicator: 'chevron', indicatorPosition: 'end', dividers: true, appearance: 'joined' }),
  controls: [
    { key: 'width', label: 'Width', type: 'range', min: 280, max: 720, step: 1, unit: 'px' },
    { key: 'radius', label: 'Radius', type: 'range', min: 0, max: 40, step: 1, unit: 'px' },
    { key: 'type', label: 'Open', type: 'select', options: [{ value: 'single', label: 'One at a time' }, { value: 'multiple', label: 'Many' }] },
    { key: 'appearance', label: 'Appearance', type: 'select', options: ['joined', 'separated'] },
    { key: 'indicator', label: 'Indicator', type: 'select', options: ['chevron', 'plus', 'none'] },
    { key: 'indicatorPosition', label: 'Indicator side', type: 'select', options: ['end', 'start'] },
    { key: 'dividers', label: 'Dividers', type: 'toggle' },
    { key: 'collapsible', label: 'Can close all', type: 'toggle' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassAccordion') +
    jsx(
      'GlassAccordion',
      {
        items: { raw: "[\n    { value: 'ship', title: 'How long does shipping take?', content: 'Express: 1–2 days…' },\n    { value: 'returns', title: 'Can I return an item?', content: 'Yes, within 30 days…' },\n  ]" },
        type: p.type,
        defaultValue: p.type === 'multiple' ? { raw: "['ship']" } : 'ship',
        collapsible: p.collapsible ? undefined : { raw: 'false' },
        appearance: p.appearance,
        indicator: p.indicator,
        indicatorPosition: p.indicatorPosition,
        dividers: p.dividers ? undefined : { raw: 'false' },
        radius: p.radius,
        ...pickGlass(p),
      },
      null,
      { type: 'single', appearance: 'joined', indicator: 'chevron', indicatorPosition: 'end', radius: 28 },
    ),
  props: [
    ['items', '{ value, title, subtitle?, content, icon?, disabled? }[]', '-', 'The sections.'],
    ['type', "'single' | 'multiple'", "'single'", 'One section open at a time, or many.'],
    ['value / defaultValue / onChange', 'string | string[] | null', '-', 'Open section(s): a value for single, an array for multiple.'],
    ['collapsible', 'boolean', 'true', 'Single mode: clicking the open section closes it.'],
    ['indicator', "'chevron' | 'plus' | 'none'", "'chevron'", 'Chevron flips; plus turns into ×.'],
    ['indicatorPosition', "'end' | 'start'", "'end'", 'Which side the indicator sits on.'],
    ['appearance', "'joined' | 'separated'", "'joined'", 'One glass panel, or a glass card per section.'],
    ['dividers', 'boolean', 'true', 'Hairlines between joined sections.'],
    ['surface', 'boolean', 'true', 'Glass behind joined sections.'],
    ['classNames', 'object', '-', 'item, trigger, icon, title, subtitle, indicator, panel, content.'],
    ...GLASS_PROPS,
  ],
};

export const BAR_LIST_ENTRY = {
  slug: 'glass-bar-list',
  name: 'Glass Bar List',
  group: 'Data Display',
  tagline: 'Ranked horizontal bars with the label inside — top pages, countries, referrers, sales by product. Bars scale to the largest value; rows can be links.',
  Demo: BarListDemo,
  defaults: glassValues({ width: 480, sort: 'desc', tone: 'accent', barOpacity: 26, barHeight: 34, gap: 6, limit: 0, showShare: false, headers: true, icons: true }),
  controls: [
    { key: 'width', label: 'Card width', type: 'range', min: 280, max: 720, step: 1, unit: 'px' },
    { key: 'sort', label: 'Sort', type: 'select', options: ['desc', 'asc', 'none'] },
    { key: 'tone', label: 'Tone', type: 'select', options: TONES },
    { key: 'barOpacity', label: 'Bar strength', type: 'range', min: 5, max: 100, step: 1, unit: '%' },
    { key: 'barHeight', label: 'Bar height', type: 'range', min: 20, max: 56, step: 1, unit: 'px' },
    { key: 'gap', label: 'Gap', type: 'range', min: 0, max: 20, step: 1, unit: 'px' },
    { key: 'limit', label: 'Limit (0 = all)', type: 'range', min: 0, max: 7, step: 1 },
    { key: 'showShare', label: 'Share %', type: 'toggle' },
    { key: 'headers', label: 'Headers', type: 'toggle' },
    { key: 'icons', label: 'Icons', type: 'toggle' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassBarList') +
    jsx(
      'GlassBarList',
      {
        items: { raw: "[\n    { label: '/pricing', value: 18240, href: '/analytics/pricing' },\n    { label: '/blog', value: 12980 },\n    { label: '/', value: 11205 },\n  ]" },
        sort: p.sort,
        tone: p.tone,
        barOpacity: p.barOpacity,
        barHeight: p.barHeight,
        gap: p.gap,
        limit: p.limit || undefined,
        showShare: p.showShare,
        labelHeader: p.headers ? 'Page' : undefined,
        valueHeader: p.headers ? 'Visitors' : undefined,
      },
      null,
      { sort: 'desc', tone: 'accent', barOpacity: 26, barHeight: 34, gap: 6, showShare: false },
    ),
  props: [
    ['items', '{ label, value, icon?, href?, onClick?, tone?, id? }[]', '-', 'The rows.'],
    ['format', '(value, item) => ReactNode', 'toLocaleString', 'Value text.'],
    ['sort', "'desc' | 'asc' | 'none'", "'desc'", 'Order of the rows.'],
    ['max', 'number', 'largest value', 'Fix the scale (e.g. to compare lists).'],
    TONE_ROW.map((v, i) => (i === 2 ? "'accent'" : v)),
    ['barOpacity', 'number', '26', 'Bar fill strength in %.'],
    ['barHeight / gap', 'number', '34 / 6', 'Row height and spacing in px.'],
    ['limit', 'number', '-', 'Show only the top N.'],
    ['showShare', 'boolean', 'false', 'Add each row’s share of the total.'],
    ['labelHeader / valueHeader', 'ReactNode', '-', 'Column titles.'],
    ['onItemClick', '(item, event) => void', '-', 'Makes rows buttons.'],
    ['classNames', 'object', '-', 'header, row, bar, label, icon, value, share.'],
    ...SURFACE_GLASS(false),
  ],
};
