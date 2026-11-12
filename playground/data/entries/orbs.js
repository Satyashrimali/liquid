import { ArrowButtonDemo } from '../../demos/ArrowButtonDemo';
import { IconOrbDemo } from '../../demos/IconOrbDemo';
import { OrbGroupDemo } from '../../demos/OrbGroupDemo';
import { imp, jsx } from '../../lib/codegen';
import { GLASS_PROPS, glassControls, glassValues, pickGlass } from '../glass';
import { ORB_ICONS, ORB_TOOLS } from '../orbTools';

const SIZE_OPTIONS = ['xs', 'sm', 'md', 'lg', 'xl'];
const LUCIDE = { play: 'Play', pause: 'Pause', heart: 'Heart', share: 'Share', eraser: 'Eraser', expand: 'Expand', crop: 'Crop', sparkle: 'Sparkles', plus: 'Plus', search: 'Search', bell: 'Bell', music: 'Music' };

const ORB_PROPS = [
  ['icon', 'ReactNode', '-', 'Any icon. It is sized to 42% of the orb via font-size, so icons using 1em scale automatically.'],
  ['label', 'ReactNode', '-', 'Text under or beside the orb. Also its accessible name.'],
  ['labelPosition', "'below' | 'right' | 'hidden'", "'below'", 'hidden keeps the label as the accessible name only.'],
  ['size', "'xs' | 'sm' | 'md' | 'lg' | 'xl' | number", "'md'", '28 / 36 / 48 / 60 / 76 px, or any number of px.'],
  ['prominent', 'boolean', 'false', 'Stained with --lg-accent.'],
  ['active', 'boolean', '-', 'Pressed / on state for toggle tools. Tints the orb and sets aria-pressed.'],
  ['as / href', 'ElementType / string', "'button'", 'Render as a link or any component.'],
  ['disabled', 'boolean', 'false', 'Fades the orb and blocks clicks.'],
  ['classNames', 'object', '-', 'orb, icon, label.'],
];

export const ICON_ORB_ENTRY = {
  slug: 'glass-icon-orb',
  name: 'Glass Icon Orb',
  group: 'Actions',
  tagline: 'Round glass button with an icon and an optional label — floating photo tools, media play/pause, quick actions. Swells under the pointer and springs back; can work as a toggle.',
  Demo: IconOrbDemo,
  defaults: glassValues({ icon: 'eraser', label: 'Clean Up', labelPosition: 'below', size: 'lg', px: 64, prominent: false, toggle: false, disabled: false, thickness: 17, refraction: 50 }),
  controls: [
    { key: 'icon', label: 'Icon', type: 'select', options: ORB_ICONS },
    { key: 'label', label: 'Label', type: 'text' },
    { key: 'labelPosition', label: 'Label position', type: 'select', options: ['below', 'right', 'hidden'] },
    { key: 'size', label: 'Size', type: 'select', options: [...SIZE_OPTIONS, 'custom'] },
    { key: 'px', label: 'Custom size', type: 'range', min: 20, max: 140, step: 1, unit: 'px' },
    { key: 'prominent', label: 'Prominent', type: 'toggle' },
    { key: 'toggle', label: 'Toggle (click me)', type: 'toggle' },
    { key: 'disabled', label: 'Disabled', type: 'toggle' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassIconOrb') +
    `import { ${LUCIDE[p.icon]} } from 'lucide-react';\n\n` +
    jsx(
      'GlassIconOrb',
      {
        icon: { raw: `<${LUCIDE[p.icon]} size="1em" />` },
        label: p.label || undefined,
        labelPosition: p.labelPosition,
        size: p.size === 'custom' ? p.px : p.size,
        prominent: p.prominent,
        disabled: p.disabled,
        ...pickGlass(p),
      },
      null,
      { labelPosition: 'below', size: 'md', prominent: false, disabled: false },
    ),
  props: [...ORB_PROPS, ...GLASS_PROPS, ['...rest', 'button props', '-', 'onClick, aria-*, data-*…']],
};

export const ORB_GROUP_ENTRY = {
  slug: 'glass-orb-group',
  name: 'Glass Orb Group',
  group: 'Actions',
  tagline: 'A row or column of icon orbs from a simple items array — tool palettes floating over a photo, share sheets, quick actions. Optional single or multiple toggle selection.',
  Demo: OrbGroupDemo,
  defaults: glassValues({ count: 3, size: 'md', labelPosition: 'below', orientation: 'horizontal', selectable: 'none', gap: 28, thickness: 14, refraction: 50 }),
  controls: [
    { key: 'count', label: 'Orbs', type: 'range', min: 1, max: ORB_TOOLS.length, step: 1 },
    { key: 'size', label: 'Size', type: 'select', options: SIZE_OPTIONS },
    { key: 'labelPosition', label: 'Labels', type: 'select', options: ['below', 'right', 'hidden'] },
    { key: 'orientation', label: 'Orientation', type: 'select', options: ['horizontal', 'vertical'] },
    { key: 'selectable', label: 'Selection', type: 'select', options: ['none', 'single', 'multiple'] },
    { key: 'gap', label: 'Gap', type: 'range', min: 0, max: 64, step: 1, unit: 'px' },
    ...glassControls(),
  ],
  code: (p) => {
    const tools = ORB_TOOLS.slice(0, p.count);
    return (
      imp('GlassOrbGroup') +
      `import { ${tools.map((t) => t.lucide).join(', ')} } from 'lucide-react';\n\n` +
      (p.selectable !== 'none' ? `const [tool, setTool] = useState(${p.selectable === 'multiple' ? '[]' : 'null'});\n\n` : '') +
      jsx(
        'GlassOrbGroup',
        {
          items: { raw: `[\n    ${tools.map((t) => `{ value: '${t.value}', label: '${t.label}', icon: <${t.lucide} size="1em" /> }`).join(',\n    ')},\n  ]` },
          size: p.size,
          labelPosition: p.labelPosition,
          orientation: p.orientation,
          selectable: p.selectable,
          value: p.selectable !== 'none' ? { raw: 'tool' } : undefined,
          onChange: p.selectable !== 'none' ? { raw: 'setTool' } : undefined,
          gap: p.gap,
          ...pickGlass(p),
        },
        null,
        { size: 'md', labelPosition: 'below', orientation: 'horizontal', selectable: 'none', gap: 20 },
      )
    );
  },
  props: [
    ['items', '{ value?, icon, label?, onClick?, href?, disabled?, aria-label? }[]', '-', 'The orbs.'],
    ['size', "'xs' … 'xl' | number", "'md'", 'Size of every orb.'],
    ['labelPosition', "'below' | 'right' | 'hidden'", "'below'", 'Where labels go.'],
    ['orientation', "'horizontal' | 'vertical'", "'horizontal'", 'Row or column.'],
    ['gap', 'number | string', '20 / 12 px', 'Space between orbs.'],
    ['selectable', "'none' | 'single' | 'multiple'", "'none'", 'Toggle behaviour: picked orbs are tinted and aria-pressed.'],
    ['value / defaultValue / onChange', 'string | string[]', '-', 'Selected value (single) or values (multiple).'],
    ['onItemClick', '(item, event) => void', '-', 'Called for any orb click.'],
    ['orbClassNames', 'object', '-', 'orb, icon, label classes for every orb.'],
    ['children', 'ReactNode', '-', 'Extra orbs or content after the items.'],
    ...GLASS_PROPS,
  ],
};

export const ARROW_BUTTON_ENTRY = {
  slug: 'glass-arrow-button',
  name: 'Glass Arrow Button',
  group: 'Actions',
  tagline: 'Round glass previous / next button for carousels, galleries and paging. Fades out when there is nowhere to go.',
  Demo: ArrowButtonDemo,
  defaults: glassValues({ size: 'md', axis: 'horizontal', strokeWidth: 2.4, disableAtEnds: true, thickness: 13, refraction: 50 }),
  controls: [
    { key: 'size', label: 'Size', type: 'select', options: SIZE_OPTIONS },
    { key: 'axis', label: 'Axis', type: 'select', options: ['horizontal', 'vertical'] },
    { key: 'strokeWidth', label: 'Chevron weight', type: 'range', min: 1, max: 4, step: 0.1 },
    { key: 'disableAtEnds', label: 'Disable at ends', type: 'toggle' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassArrowButton') +
    `<GlassArrowButton direction="${p.axis === 'vertical' ? 'up' : 'left'}" onClick={prev} disabled={page === 0} />\n` +
    jsx('GlassArrowButton', { direction: p.axis === 'vertical' ? 'down' : 'right', onClick: { raw: 'next' }, size: p.size, strokeWidth: p.strokeWidth, ...pickGlass(p) }, null, { size: 'sm', strokeWidth: 2.4 }),
  props: [
    ['direction', "'left' | 'right' | 'up' | 'down'", "'right'", 'Which way the chevron points. Sets the default aria-label (Previous / Next).'],
    ['size', "'xs' … 'xl' | number", "'sm'", 'Orb size.'],
    ['strokeWidth', 'number', '2.4', 'Chevron thickness.'],
    ['icon', 'ReactNode', 'chevron', 'Use your own arrow instead.'],
    ['disabled', 'boolean', 'false', 'Fades the button (e.g. on the first or last page).'],
    ['...GlassIconOrb props', '', '', 'label, prominent, as, href, classNames…'],
    ...GLASS_PROPS,
  ],
};
