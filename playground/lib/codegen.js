import { GLASS_DEFAULTS } from '../../src';

/* Builds the copy-paste code shown in each page's Code tab. */

function attr(key, value) {
  if (value === true) return key;
  if (value?.raw) return `${key}={${value.raw}}`;
  if (typeof value === 'string') return `${key}="${value}"`;
  return `${key}={${typeof value === 'object' ? JSON.stringify(value) : value}}`;
}

/** Glass settings that do nothing on a solid surface. */
const LENS_ONLY = ['material', 'light', 'lightIntensity', 'thickness', 'refraction', 'chromatic', 'liquidity', 'blur', 'saturation', 'brightness', 'dim'];

/** GlassButton → Button: the non-glass twin's name, everywhere in a snippet. */
export const plainNames = (code) => code.replace(/\bGlass(?!Provider\b)(?=[A-Z])/g, '');

/**
 * Print a JSX element, including only props that differ from the defaults.
 * Wrap a value as { raw: 'expr' } to print it unquoted: prop={expr}.
 */
export function jsx(name, props, children, baseline = {}) {
  if (props.material === 'solid') props = Object.fromEntries(Object.entries(props).filter(([k]) => !LENS_ONLY.includes(k)));
  const libDefaults = { ...GLASS_DEFAULTS, blur: props.variant === 'clear' ? 0.5 : 6, ...baseline };
  const attrs = Object.entries(props)
    .filter(([k, v]) => v !== undefined && v !== libDefaults[k] && !(v === false && libDefaults[k] === undefined))
    .map(([k, v]) => attr(k, v));
  const open = attrs.length > 2 ? `<${name}\n  ${attrs.join('\n  ')}\n` : `<${name}${attrs.length ? ' ' + attrs.join(' ') : ''}`;
  if (!children) return `${open}${attrs.length > 2 ? '' : ' '}/>`;
  return `${open}>\n  ${children}\n</${name}>`;
}

/** The import lines every snippet starts with. */
export const imp = (...names) => `import { ${names.join(', ')} } from 'glassform';\nimport 'glassform/styles.css';\n\n`;

/** Print an items/options array for the tab bar and segmented snippets. */
export function itemsCode(items, withLabel, withIcon) {
  const rows = items.map((it) => {
    const parts = [`value: '${it.value}'`];
    if (withLabel) parts.push(`label: '${it.label.replace(/'/g, "\\'")}'`);
    if (withIcon) parts.push(`icon: <${it.lucide} />`);
    return `{ ${parts.join(', ')} }`;
  });
  return `[\n    ${rows.join(',\n    ')},\n  ]`;
}

/** import line for the lucide-react icons used by a snippet. */
export const lucideImport = (items) => `import { ${[...new Set(items.map((i) => i.lucide))].join(', ')} } from 'lucide-react';\n\n`;
