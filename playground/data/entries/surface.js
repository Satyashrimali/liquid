import { SurfaceDemo } from '../../demos/SurfaceDemo';
import { imp, jsx } from '../../lib/codegen';
import { GLASS_PROPS, glassControls, glassValues, pickGlass } from '../glass';
import { SURFACE_PRESETS } from '../presets';

export const SURFACE_ENTRY = {
  slug: 'glass-surface',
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
};
