import { ButtonDemo } from '../demos/ButtonDemo';
import { SegmentedDemo } from '../demos/SegmentedDemo';
import { SliderDemo } from '../demos/SliderDemo';
import { SurfaceDemo } from '../demos/SurfaceDemo';
import { SwitchDemo } from '../demos/SwitchDemo';
import { TabBarDemo } from '../demos/TabBarDemo';
import { imp, itemsCode, jsx, lucideImport } from '../lib/codegen';
import { GLASS_PROPS, glassControls, glassValues, KNOB_CONTROLS, KNOB_GLASS_PROPS, pickGlass } from './glass';
import { buildItems, ICON_SETS, SEG_ICONS } from './items';
import { SURFACE_PRESETS } from './presets';
import { CARD_ENTRY } from './entries/card';
import { CHECKBOX_ENTRY } from './entries/checkbox';
import { SPARKLINE_ENTRY } from './entries/sparkline';
import { STAT_CARD_ENTRY } from './entries/statCard';
import { TABLE_ENTRY } from './entries/table';
import { ARROW_BUTTON_ENTRY, ICON_ORB_ENTRY, ORB_GROUP_ENTRY } from './entries/orbs';
import { PAGE_DOTS_ENTRY, PRODUCT_BAR_ENTRY } from './entries/navigationBars';
import { CAROUSEL_ENTRY, MEDIA_CARD_ENTRY } from './entries/media';
import {
  ACCORDION_ENTRY,
  AVATAR_ENTRY,
  AVATAR_GROUP_ENTRY,
  BADGE_ENTRY,
  BAR_LIST_ENTRY,
  DESCRIPTION_LIST_ENTRY,
  LIST_ENTRY,
  PROGRESS_ENTRY,
  PROGRESS_RING_ENTRY,
  TIMELINE_ENTRY,
} from './entries/dataDisplay';

/**
 * One entry per component page (bigger pages live in ./entries/):
 *   group     – sidebar section (see GROUP_ORDER in nav.js)
 *   stageHeight – optional Tailwind height classes for the preview
 *   Demo      – component rendered in the preview, receives the current values as `p`
 *   defaults  – starting values for the Customize panel
 *   controls  – Customize panel schema
 *   onChange  – optional: custom value updates (e.g. presets)
 *   code      – builds the Code tab snippet from the values
 *   props     – Props table rows: [name, type, default, description]
 */
export const COMPONENTS = [
  {
    slug: 'glass-surface',
    group: 'Layout',
    name: 'Glass Surface',
    tagline: 'The base liquid glass material. Lenses the background at its rim, catches light from your cursor, and frames anything you put inside.',
    Demo: SurfaceDemo,
    defaults: glassValues({ preset: 'panel', width: 340, height: 220, radius: 34 }),
    controls: [
      { key: 'preset', label: 'Preset', type: 'select', options: Object.entries(SURFACE_PRESETS).map(([value, p]) => ({ value, label: p.label })) },
      { key: 'width', label: 'Width', type: 'range', min: 80, max: 560, step: 1, unit: 'px' },
      { key: 'height', label: 'Height', type: 'range', min: 40, max: 400, step: 1, unit: 'px' },
      { key: 'radius', label: 'Radius', type: 'range', min: 0, max: 200, step: 1, unit: 'px' },
      ...glassControls(),
    ],
    onChange: (key, value, values) => {
      if (key !== 'preset') return { ...values, [key]: value };
      const p = SURFACE_PRESETS[value];
      return { ...values, preset: value, width: p.width, height: p.height, radius: p.radius };
    },
    code: (p) =>
      imp('GlassSurface') +
      jsx('GlassSurface', { ...pickGlass(p), radius: p.radius, style: { width: p.width, height: p.height } }, '{/* your content */}'),
    props: [
      ['children', 'ReactNode', '-', 'Content shown on the glass.'],
      ...GLASS_PROPS,
      ['...rest', 'div props', '-', 'className, style, onClick… are passed to the div.'],
    ],
  },
  CARD_ENTRY,
  STAT_CARD_ENTRY,
  TABLE_ENTRY,
  SPARKLINE_ENTRY,
  BADGE_ENTRY,
  AVATAR_ENTRY,
  AVATAR_GROUP_ENTRY,
  PROGRESS_ENTRY,
  PROGRESS_RING_ENTRY,
  LIST_ENTRY,
  DESCRIPTION_LIST_ENTRY,
  TIMELINE_ENTRY,
  ACCORDION_ENTRY,
  BAR_LIST_ENTRY,
  {
    slug: 'glass-button',
    group: 'Actions',
    name: 'Glass Button',
    tagline: 'Capsule button that swells under the pointer and springs back, like Apple’s interactive glass. Prominent buttons are stained with your accent colour.',
    Demo: ButtonDemo,
    defaults: glassValues({ label: 'Continue', size: 'xl', prominent: false, thickness: 14, refraction: 45 }),
    controls: [
      { key: 'label', label: 'Label', type: 'text' },
      { key: 'size', label: 'Size', type: 'select', options: ['sm', 'md', 'lg', 'xl'] },
      { key: 'prominent', label: 'Prominent', type: 'toggle' },
      ...glassControls(),
    ],
    code: (p) =>
      imp('GlassButton') +
      jsx('GlassButton', { size: p.size === 'md' ? undefined : p.size, prominent: p.prominent || undefined, ...pickGlass(p) }, p.label),
    props: [
      ['size', "'sm' | 'md' | 'lg' | 'xl'", "'md'", 'Button height and text size.'],
      ['prominent', 'boolean', 'false', 'Tints the glass with --lg-accent. Use for the single primary action.'],
      ...GLASS_PROPS,
      ['...rest', 'button props', '-', 'onClick, disabled, type… are passed to the button.'],
    ],
  },
  {
    slug: 'glass-tab-bar',
    group: 'Navigation',
    name: 'Glass Tab Bar',
    tagline: 'Floating tab bar with your own icons and labels. Tap a tab, or press and slide across the bar — the selection lens turns to glass and follows your finger.',
    Demo: TabBarDemo,
    defaults: glassValues({ set: 'navigation', labels: 'Home, Search, Saved, Profile', showLabels: true, thickness: 22 }),
    controls: [
      { key: 'set', label: 'Icon set', type: 'select', options: Object.entries(ICON_SETS).map(([value, v]) => ({ value, label: v.label })) },
      { key: 'labels', label: 'Labels', type: 'text' },
      { key: 'showLabels', label: 'Show labels', type: 'toggle' },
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
      ...GLASS_PROPS,
    ],
  },
  {
    slug: 'glass-segmented',
    group: 'Inputs',
    name: 'Glass Segmented',
    tagline: 'Segmented control with any number of options — text, icons, or both. Click, use the arrow keys, or press and slide: the thumb turns to glass and follows you.',
    Demo: SegmentedDemo,
    defaults: glassValues({ labels: 'Day, Week, Month, Year', content: 'text', fullWidth: false }),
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
      ...GLASS_PROPS,
    ],
  },
  {
    slug: 'glass-switch',
    group: 'Inputs',
    name: 'Glass Switch',
    tagline: 'Toggle you can click or slide. The knob is solid at rest and turns into liquid glass while pressed or dragged — straight from Apple’s guidance for controls.',
    Demo: SwitchDemo,
    defaults: glassValues({ thickness: 10, refraction: 35, chromatic: 0.35, blur: 0, scale: 1.6 }),
    controls: [{ key: 'scale', label: 'Preview zoom', type: 'range', min: 1, max: 3, step: 0.1 }, ...KNOB_CONTROLS],
    code: (p) =>
      imp('GlassSwitch') + jsx('GlassSwitch', { ...pickGlass(p), defaultChecked: true }, null, { thickness: 10, refraction: 35, chromatic: 0.35, blur: 0 }),
    props: [
      ['checked', 'boolean', '-', 'Controlled state.'],
      ['defaultChecked', 'boolean', 'false', 'Initial state when uncontrolled.'],
      ['onChange', '(checked) => void', '-', 'Called when toggled (click or slide).'],
      ['disabled', 'boolean', 'false', 'Disables the switch.'],
      ...KNOB_GLASS_PROPS,
    ],
  },
  {
    slug: 'glass-slider',
    group: 'Inputs',
    name: 'Glass Slider',
    tagline: 'Slider with a thumb that becomes a magnifying glass lens while you drag it.',
    Demo: SliderDemo,
    defaults: glassValues({ thickness: 10, refraction: 40, chromatic: 0.4, blur: 0, width: 420 }),
    controls: [{ key: 'width', label: 'Width', type: 'range', min: 200, max: 560, step: 1, unit: 'px' }, ...KNOB_CONTROLS],
    code: (p) =>
      imp('GlassSlider') + jsx('GlassSlider', { ...pickGlass(p), defaultValue: 40 }, null, { thickness: 10, refraction: 40, chromatic: 0.4, blur: 0 }),
    props: [
      ['value', 'number', '-', 'Controlled value.'],
      ['defaultValue', 'number', '50', 'Initial value when uncontrolled.'],
      ['min / max / step', 'number', '0 / 100 / 1', 'Range and step size.'],
      ['onChange', '(value) => void', '-', 'Called while dragging and on keyboard input.'],
      ...KNOB_GLASS_PROPS,
    ],
  },
  CHECKBOX_ENTRY,
  ICON_ORB_ENTRY,
  ORB_GROUP_ENTRY,
  ARROW_BUTTON_ENTRY,
  PAGE_DOTS_ENTRY,
  PRODUCT_BAR_ENTRY,
  CAROUSEL_ENTRY,
  MEDIA_CARD_ENTRY,
];
