import { GLASS_DEFAULTS } from '../../src';

/* Shared glass settings ("matrices") used by every component page. */

export const GLASS_CONTROLS = {
  material: {
    key: 'material',
    label: 'Material',
    type: 'select',
    options: [
      { value: 'glass', label: 'Liquid glass' },
      { value: 'solid', label: 'Solid (non-glass)' },
    ],
  },
  variant: { key: 'variant', label: 'Variant', type: 'select', options: ['regular', 'clear'] },
  light: { key: 'light', label: 'Mouse light', type: 'toggle' },
  lightIntensity: { key: 'lightIntensity', label: 'Light intensity', type: 'range', min: 0, max: 1.5, step: 0.05 },
  thickness: { key: 'thickness', label: 'Thickness', type: 'range', min: 2, max: 60, step: 1, unit: 'px' },
  refraction: { key: 'refraction', label: 'Refraction', type: 'range', min: 0, max: 100, step: 1 },
  chromatic: { key: 'chromatic', label: 'Chromatic', type: 'range', min: 0, max: 1, step: 0.01 },
  liquidity: { key: 'liquidity', label: 'Liquidity', type: 'range', min: 0, max: 1, step: 0.01 },
  blur: { key: 'blur', label: 'Frost blur', type: 'range', min: 0, max: 24, step: 0.5, unit: 'px' },
  saturation: { key: 'saturation', label: 'Saturation', type: 'range', min: 0, max: 3, step: 0.05 },
  brightness: { key: 'brightness', label: 'Brightness', type: 'range', min: 0.5, max: 1.6, step: 0.01 },
  shadow: { key: 'shadow', label: 'Shadow', type: 'range', min: 0, max: 1, step: 0.01 },
  dim: { key: 'dim', label: 'Dim 35%', type: 'toggle' },
};

export const GLASS_ORDER = Object.keys(GLASS_CONTROLS);

/** All glass controls, optionally leaving some out. */
export const glassControls = (...skip) => GLASS_ORDER.filter((k) => !skip.includes(k)).map((k) => GLASS_CONTROLS[k]);

/** Starting values for a page: library defaults + page-specific overrides. */
export const glassValues = (overrides = {}) => {
  const { tint, radius, ...base } = GLASS_DEFAULTS; // eslint-disable-line no-unused-vars
  return { ...base, blur: 6, ...overrides };
};

/** Build a `colors` prop from colour controls: { active: p.activeColor, … }, leaving out the unset ones. */
export const pickColors = (map) => {
  const set = Object.entries(map).filter(([, v]) => v);
  return set.length ? Object.fromEntries(set) : undefined;
};

/** Pull just the glass settings out of a page's values. */
export const pickGlass = (p) => Object.fromEntries(GLASS_ORDER.map((k) => [k, p[k]]));

/** Props-table rows shared by every glass component. */
export const GLASS_PROPS = [
  ['material', "'glass' | 'solid'", "'glass'", 'Solid renders an ordinary opaque surface: no lens, frost or light. The plain-named export (Button for GlassButton, Card for GlassCard…) is this component with solid already set.'],
  ['variant', "'regular' | 'clear'", "'regular'", 'Regular frosts and adjusts luminosity for legibility. Clear is highly translucent — only use over rich media.'],
  ['light', 'boolean', 'true', 'Pointer-following specular highlight and rim light.'],
  ['lightIntensity', 'number', '0.9', 'Strength of the highlight and rim light (0–1.5).'],
  ['thickness', 'number', '26', 'Width in px of the curved rim that bends light. Thicker glass = wider lens band.'],
  ['refraction', 'number', '60', 'How strongly the rim bends what is behind it (0–100). 0 turns lensing off.'],
  ['chromatic', 'number', '0.3', 'Rainbow colour fringing at the rim, like real glass splitting light (0–1).'],
  ['liquidity', 'number', '0', 'Flowing, wobbly distortion that slowly moves (0–1).'],
  ['blur', 'number', '6 / 0.5', 'Frost blur in px. Default depends on variant.'],
  ['saturation', 'number', '1.6', 'Colour saturation of the backdrop.'],
  ['brightness', 'number', '1.05', 'Brightness of the backdrop.'],
  ['shadow', 'number', '0.6', 'Elevation shadow (0–1).'],
  ['dim', 'boolean', 'false', 'Adds a 35% dark layer — Apple recommends it for clear glass over bright content.'],
  ['tint', 'string', '-', 'Stained-glass colour. Reserve for primary actions.'],
  ['radius', 'number | string', '28', 'Corner radius. Also respects Tailwind rounded-* classes.'],
  ['colors', 'object', '-', 'Colours for this component and its parts, any CSS colour each: background, text, muted, accent, onAccent, hover, active, activeText, divider, border, track, field.'],
];

/** Props rows for small controls (switch, slider) where some settings don't apply. */
export const KNOB_GLASS_PROPS = GLASS_PROPS.filter(([k]) => !['variant', 'dim', 'radius', 'shadow'].includes(k));

/** Controls for small controls (switch, slider). */
export const KNOB_CONTROLS = ['material', 'light', 'lightIntensity', 'thickness', 'refraction', 'chromatic', 'liquidity', 'blur'].map((k) => GLASS_CONTROLS[k]);
