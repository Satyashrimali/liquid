import { createContext, useContext } from 'react';

/**
 * Every tunable "matrix" of the glass. Any component accepts these as props;
 * <GlassProvider> sets defaults for everything inside it.
 */
export const GLASS_DEFAULTS = {
  /** 'glass' = liquid glass. 'solid' = ordinary opaque surface: no lens, frost or light (what Button, Card… use). */
  material: 'glass',
  /** 'regular' = frosted, legible (most UI). 'clear' = highly translucent, for rich media. */
  variant: 'regular',
  /** Pointer-following specular light. */
  light: true,
  /** Strength of highlight + rim light, 0–1.5. */
  lightIntensity: 0.9,
  /** Width in px of the curved rim that bends light. */
  thickness: 26,
  /** How strongly the rim bends the background, 0–100. */
  refraction: 60,
  /** Rainbow colour fringing at the rim, 0–1. */
  chromatic: 0.3,
  /** Flowing, wobbly distortion, 0–1. 0 = still glass. */
  liquidity: 0,
  /** Frost blur in px. Defaults to 6 (regular) / 0.5 (clear). */
  blur: undefined,
  /** Colour saturation of what's behind. */
  saturation: 1.6,
  /** Brightness of what's behind. */
  brightness: 1.05,
  /** Drop shadow / elevation, 0–1. */
  shadow: 0.6,
  /** Dark 35% dimming layer for clear glass over bright content (Apple HIG). */
  dim: false,
  /** Stained-glass tint, any CSS colour. Use sparingly — for primary actions. */
  tint: undefined,
  /** Corner radius (number = px). */
  radius: undefined,
  /**
   * Colours for this component and its parts, any CSS colour each:
   * { background, text, muted, accent, onAccent, hover, active, activeText, divider, border, track, field, overlay }
   */
  colors: undefined,
};

/** `colors` keys → the CSS tokens the components read. `background` is the surface itself (same as `tint`). */
const COLOR_TOKENS = {
  text: '--lg-text',
  muted: '--lg-muted',
  accent: '--lg-accent',
  onAccent: '--lg-on-accent',
  hover: '--lg-row-hover',
  active: '--lg-active-fill',
  activeText: '--lg-active-text',
  divider: '--lg-divider',
  border: '--lg-solid-border',
  track: '--lg-track',
  field: '--lg-field',
  overlay: '--lg-overlay',
};

/** Turn a `colors` object into CSS custom properties for a component's root style. */
export function colorVars(colors) {
  if (!colors) return undefined;
  const vars = {};
  for (const key in COLOR_TOKENS) if (colors[key]) vars[COLOR_TOKENS[key]] = colors[key];
  return vars;
}

export const GLASS_KEYS = Object.keys(GLASS_DEFAULTS);

/** Holds app-wide defaults set by <GlassProvider>. */
export const GlassContext = createContext(null);

/** Merge: component props → nearest provider → library defaults. */
export function useGlassOptions(props) {
  const ctx = useContext(GlassContext);
  const out = {};
  for (const key of GLASS_KEYS) {
    out[key] = props[key] !== undefined ? props[key] : ctx?.[key] !== undefined ? ctx[key] : GLASS_DEFAULTS[key];
  }
  if (out.blur === undefined) out.blur = out.variant === 'clear' ? 0.5 : 6;
  return out;
}

/** Split a component's props into glass options and everything else. */
export function splitGlassProps(props) {
  const glass = {};
  const rest = {};
  for (const key in props) {
    if (GLASS_KEYS.includes(key)) glass[key] = props[key];
    else rest[key] = props[key];
  }
  return [glass, rest];
}
