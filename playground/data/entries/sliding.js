import { SegmentedDemo } from '../../demos/SegmentedDemo';
import { TabBarDemo } from '../../demos/TabBarDemo';
import { imp, itemsCode, jsx, lucideImport } from '../../lib/codegen';
import { GLASS_PROPS, glassControls, glassValues, pickGlass } from '../glass';
import { buildItems, ICON_SETS, SEG_ICONS } from '../items';

/* The two controls with a sliding glass thumb. */
export const TAB_BAR_ENTRY = {
  slug: 'glass-tab-bar',
  name: 'Glass Tab Bar',
  tagline: 'Floating tab bar with your own icons and labels. Tap a tab, or press and slide across the bar — the selection lens turns to glass and follows your finger.',
  Demo: TabBarDemo,
  defaults: glassValues({ set: 'navigation', labels: 'Home, Search, Saved, Profile', showLabels: true, indicator: 'glass', surface: true, thickness: 22 }),
  controls: [
    { key: 'set', label: 'Icon set', type: 'select', options: Object.entries(ICON_SETS).map(([value, v]) => ({ value, label: v.label })) },
    { key: 'labels', label: 'Labels', type: 'text' },
    { key: 'showLabels', label: 'Show labels', type: 'toggle' },
    { key: 'indicator', label: 'Indicator', type: 'select', options: ['glass', 'pill', 'underline', 'none'] },
    { key: 'surface', label: 'Glass capsule', type: 'toggle' },
    ...glassControls(),
  ],
  onChange: (key, value, values) =>
    key === 'set'
      ? { ...values, set: value, labels: ICON_SETS[value].items.slice(0, 4).map((i) => i[1]).join(', ') }
      : { ...values, [key]: value },
  code: (p) => {
    const items = buildItems(p.labels, ICON_SETS[p.set].items);
    return (
      imp('GlassTabBar') +
      `// Use any icons — lucide-react, heroicons, or your own SVGs\n` +
      lucideImport(items) +
      `const [tab, setTab] = useState('${items[0]?.value}');\n\n` +
      jsx('GlassTabBar', {
        items: { raw: itemsCode(items, true, true) },
        value: { raw: 'tab' },
        onChange: { raw: 'setTab' },
        showLabels: p.showLabels ? undefined : { raw: 'false' },
        indicator: p.indicator === 'glass' ? undefined : p.indicator,
        surface: p.surface ? undefined : { raw: 'false' },
        ...pickGlass(p),
      })
    );
  },
  props: [
    ['items', '{ value, icon?, label?, disabled?, aria-label? }[]', '-', 'The tabs. icon is any ReactNode; label can be text or a node. Use as many as fit.'],
    ['value', 'string', '-', 'Selected tab (controlled).'],
    ['onChange', '(value) => void', '-', 'Called on tap, on slide-release, and with arrow keys.'],
    ['showLabels', 'boolean', 'true', 'Show labels under the icons. When false, labels become the accessible names.'],
    ['fullWidth', 'boolean', 'false', 'Stretch to the container; tabs share the width.'],
    ['thumbGlass', 'object', '-', 'Glass settings for the selection lens, e.g. { thickness: 14, chromatic: 0.5 }.'],
    ['indicator', "'glass' | 'pill' | 'underline' | 'none'", "'glass'", 'How the selection looks. It slides between options in every style; glass turns to liquid glass while dragged.'],
    ['surface', 'boolean', 'true', 'false drops the glass capsule behind the options, e.g. underline tabs on a card.'],
    ...GLASS_PROPS,
  ],
};

export const SEGMENTED_ENTRY = {
  slug: 'glass-segmented',
  name: 'Glass Segmented',
  tagline: 'Segmented control with any number of options — text, icons, or both. Click, use the arrow keys, or press and slide: the thumb turns to glass and follows you.',
  Demo: SegmentedDemo,
  defaults: glassValues({ labels: 'Day, Week, Month, Year', content: 'text', fullWidth: false, indicator: 'glass', surface: true }),
  controls: [
    { key: 'labels', label: 'Options', type: 'text' },
    {
      key: 'content',
      label: 'Content',
      type: 'select',
      options: [
        { value: 'text', label: 'Text' },
        { value: 'icon', label: 'Icons' },
        { value: 'both', label: 'Icon + text' },
      ],
    },
    { key: 'fullWidth', label: 'Full width', type: 'toggle' },
    { key: 'indicator', label: 'Indicator', type: 'select', options: ['glass', 'pill', 'underline', 'none'] },
    { key: 'surface', label: 'Glass capsule', type: 'toggle' },
    ...glassControls(),
  ],
  code: (p) => {
    const items = buildItems(p.labels, SEG_ICONS);
    const withIcon = p.content !== 'text';
    return (
      imp('GlassSegmented') +
      (withIcon ? lucideImport(items) : '') +
      `const [value, setValue] = useState('${items[0]?.value}');\n\n` +
      jsx('GlassSegmented', {
        options: { raw: itemsCode(items, true, withIcon) },
        value: { raw: 'value' },
        onChange: { raw: 'setValue' },
        showLabels: p.content === 'icon' ? { raw: 'false' } : undefined,
        fullWidth: p.fullWidth || undefined,
        indicator: p.indicator === 'glass' ? undefined : p.indicator,
        surface: p.surface ? undefined : { raw: 'false' },
        ...pickGlass(p),
      })
    );
  },
  props: [
    ['options', '{ value, label?, icon?, disabled?, aria-label? }[]', '-', 'The segments — as many as you need. Each can have a label, an icon, or both.'],
    ['value', 'string', '-', 'Selected value (controlled).'],
    ['onChange', '(value) => void', '-', 'Called on click, on slide-release, and with arrow keys / Home / End.'],
    ['showLabels', 'boolean', 'true', 'Set false for icon-only segments (labels become accessible names).'],
    ['fullWidth', 'boolean', 'false', 'Stretch to the container; segments share the width equally.'],
    ['thumbGlass', 'object', '-', 'Glass settings for the sliding thumb.'],
    ['indicator', "'glass' | 'pill' | 'underline' | 'none'", "'glass'", 'How the selection looks. It slides between options in every style; glass turns to liquid glass while dragged.'],
    ['surface', 'boolean', 'true', 'false drops the glass capsule behind the options, e.g. underline tabs on a card.'],
    ...GLASS_PROPS,
  ],
};
