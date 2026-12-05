import { AuroraDemo } from '../../demos/AuroraDemo';
import { CausticsDemo } from '../../demos/CausticsDemo';
import { GalaxyDemo } from '../../demos/GalaxyDemo';
import { GlyphRainDemo } from '../../demos/GlyphRainDemo';
import { LightningDemo } from '../../demos/LightningDemo';
import { PlasmaDemo } from '../../demos/PlasmaDemo';
import { RetroGridDemo } from '../../demos/RetroGridDemo';
import { DotFieldDemo } from '../../demos/DotFieldDemo';
import { IridescentDemo } from '../../demos/IridescentDemo';
import { LightRaysDemo } from '../../demos/LightRaysDemo';
import { LiquidDemo } from '../../demos/LiquidDemo';
import { OrbDemo } from '../../demos/OrbDemo';
import { SilkDemo } from '../../demos/SilkDemo';
import { TunnelDemo } from '../../demos/TunnelDemo';
import { MeshDemo } from '../../demos/MeshDemo';
import { ParticlesDemo } from '../../demos/ParticlesDemo';
import { PatternDemo } from '../../demos/PatternDemo';
import { WavesDemo } from '../../demos/WavesDemo';
import { imp, jsx } from '../../lib/codegen';
import { CONTENT_CONTROL, PALETTE_CONTROL, paletteCode } from '../palettes';

/* Backgrounds: full-bleed, animated or patterned, for heroes and sign-in pages, with glass on top. */

const STAGE = 'h-[520px] sm:h-[580px]';

/** Rows every background shares. */
const COMMON_PROPS = [
  ['children', 'ReactNode', '-', 'Content on top of the background.'],
  ['base', 'string', 'dark', 'Colour behind everything.'],
  ['speed', 'number', '1', '0 stops the animation, 2 runs twice as fast.'],
  ['paused', 'boolean', 'false', 'Hold the animation. Reduce Motion pauses it too.'],
  ['grain', 'number', 'varies', 'Film grain over the colour, 0–1. Hides banding in large gradients.'],
  ['className / style', '', '-', 'It is a relatively positioned box. Pass className="absolute inset-0" to use it as a layer behind content you already have.'],
];

/** Wraps the snippet so it shows how to put content on top. */
const withContent = (name, props, baseline) =>
  imp(name, 'GlassButton') +
  jsx(name, { className: 'min-h-screen grid place-items-center', ...props }, '<GlassButton size="lg" prominent>Get started</GlassButton>', baseline);

export const MESH_ENTRY = {
  slug: 'mesh-background',
  name: 'Mesh Background',
  tagline: 'An animated mesh gradient: soft blobs of colour that drift, swell and melt into each other. Turn on Interactive and one more blob follows the pointer. The best thing to put glass on.',
  Demo: MeshDemo,
  fullBleed: true,
  stageHeight: STAGE,
  defaults: { palette: 'vivid', base: '#05050a', intensity: 0.9, softness: 0, scale: 1, interactive: true, blendMode: 'normal', speed: 1, grain: 0.07, content: 'card' },
  controls: [
    PALETTE_CONTROL,
    { key: 'base', label: 'Base colour', type: 'color' },
    { key: 'intensity', label: 'Intensity', type: 'range', min: 0.1, max: 1, step: 0.05 },
    { key: 'softness', label: 'Extra softness', type: 'range', min: 0, max: 100, step: 1, unit: 'px' },
    { key: 'scale', label: 'Blob size', type: 'range', min: 0.4, max: 1.8, step: 0.05 },
    { key: 'interactive', label: 'Follow the pointer', type: 'toggle' },
    { key: 'blendMode', label: 'Blend', type: 'select', options: ['normal', 'screen', 'lighten', 'plus-lighter'] },
    { key: 'speed', label: 'Speed', type: 'range', min: 0, max: 4, step: 0.1 },
    { key: 'grain', label: 'Grain', type: 'range', min: 0, max: 0.3, step: 0.01 },
    CONTENT_CONTROL,
  ],
  code: (p) =>
    withContent(
      'MeshBackground',
      { palette: p.palette === 'vivid' ? undefined : paletteCode(p.palette), base: p.base || undefined, intensity: p.intensity, softness: p.softness, scale: p.scale, interactive: p.interactive, blendMode: p.blendMode, speed: p.speed, grain: p.grain },
      { base: '#05050a', intensity: 0.9, softness: 0, scale: 1, blendMode: 'normal', speed: 1, grain: 0.07 },
    ),
  props: [
    ['palette', 'string[]', 'MESH_PALETTE', 'One blob per colour, up to 6.'],
    ['intensity', 'number', '0.9', 'Opacity of the blobs, 0–1.'],
    ['softness', 'number', '0', 'Extra blur in px. The blobs are soft already; 20–60 melts them together.'],
    ['scale', 'number', '1', 'Blob size multiplier.'],
    ['interactive', 'boolean', 'false', 'A blob follows the pointer, easing behind it.'],
    ['pointerColor', 'string', 'first colour', 'Colour of the pointer blob.'],
    ['blendMode', "'normal' | 'screen' | 'lighten' | 'plus-lighter'", "'normal'", 'How blobs mix where they overlap. screen and plus-lighter glow.'],
    ...COMMON_PROPS,
  ],
};

export const PATTERN_ENTRY = {
  slug: 'pattern-background',
  name: 'Pattern Background',
  tagline: 'Quiet geometry for docs, dashboards and sign-in pages: dots, grid, lines, diagonal stripes, plus signs or checks, fading out where you want. Add a soft glow, a slow drift, or a spotlight that lights the pattern up under the pointer.',
  Demo: PatternDemo,
  fullBleed: true,
  stageHeight: STAGE,
  defaults: { pattern: 'dots', size: 24, strokeWidth: 1.25, opacity: 0.28, base: '#050507', fade: 'radial', glow: '#3b82f6', drift: false, spotlight: true, speed: 1, content: 'hero' },
  controls: [
    { key: 'pattern', label: 'Pattern', type: 'select', options: ['dots', 'grid', 'lines', 'diagonal', 'plus', 'checker'] },
    { key: 'size', label: 'Size', type: 'range', min: 8, max: 96, step: 1, unit: 'px' },
    { key: 'strokeWidth', label: 'Line / dot', type: 'range', min: 0.5, max: 4, step: 0.25, unit: 'px' },
    { key: 'opacity', label: 'Pattern opacity', type: 'range', min: 0.03, max: 0.6, step: 0.01 },
    { key: 'base', label: 'Base colour', type: 'color' },
    { key: 'fade', label: 'Fade', type: 'select', options: ['none', 'radial', 'top', 'bottom', 'edges'] },
    { key: 'glow', label: 'Glow colour', type: 'color' },
    { key: 'drift', label: 'Drift', type: 'toggle' },
    { key: 'spotlight', label: 'Spotlight under the pointer', type: 'toggle' },
    { key: 'speed', label: 'Drift speed', type: 'range', min: 0.2, max: 4, step: 0.1 },
    CONTENT_CONTROL,
  ],
  code: (p) =>
    withContent(
      'PatternBackground',
      {
        pattern: p.pattern,
        size: p.size,
        strokeWidth: p.strokeWidth,
        color: `rgba(255,255,255,${p.opacity})`,
        base: p.base || undefined,
        fade: p.fade,
        glow: p.glow ? `${p.glow}59` : undefined,
        drift: p.drift,
        spotlight: p.spotlight,
        speed: p.drift ? p.speed : undefined,
      },
      { pattern: 'dots', size: 24, strokeWidth: 1, color: 'rgba(255,255,255,0.16)', base: '#050507', fade: 'radial', speed: 1 },
    ),
  props: [
    ['pattern', "'dots' | 'grid' | 'lines' | 'diagonal' | 'plus' | 'checker'", "'dots'", 'The shape that repeats.'],
    ['size', 'number', '24', 'px between repeats.'],
    ['strokeWidth', 'number', '1', 'Line width, or dot radius, in px.'],
    ['color', 'string', "'rgba(255,255,255,0.16)'", 'Pattern colour.'],
    ['fade', "'none' | 'radial' | 'top' | 'bottom' | 'edges'", "'radial'", 'Where the pattern fades out.'],
    ['glow', 'string', '-', 'Colour of a soft glow at the top.'],
    ['drift', 'boolean', 'false', 'The pattern slowly slides diagonally (seamless).'],
    ['spotlight', 'boolean', 'false', 'The pattern brightens in a circle around the pointer.'],
    ['spotlightColor / spotlightSize', 'string / number', "'rgba(255,255,255,0.7)' / 220", 'Colour and radius (px) of that spotlight.'],
    ...COMMON_PROPS,
  ],
};

export const PARTICLES_ENTRY = {
  slug: 'particles-background',
  name: 'Particles Background',
  tagline: 'Particles on a canvas: dust floating in every direction, bubbles rising, or a starfield flying towards you. Link nearby particles into a network, and let the pointer push them away or pull them in. Stops when off screen.',
  Demo: ParticlesDemo,
  fullBleed: true,
  stageHeight: STAGE,
  defaults: { mode: 'float', count: 90, palette: 'mono', particleSize: 1.6, speed: 1, links: true, linkDistance: 120, pointer: 'repel', base: '#04050a', content: 'hero' },
  onChange: (key, value, values) => {
    if (key !== 'mode') return { ...values, [key]: value };
    if (value === 'warp') return { ...values, mode: value, links: false, count: 260, palette: 'mono' };
    if (value === 'rise') return { ...values, mode: value, links: false, count: 70, particleSize: 2.4, palette: 'candy' };
    return { ...values, mode: value, links: true, count: 90, particleSize: 1.6, palette: 'mono' };
  },
  controls: [
    {
      key: 'mode',
      label: 'Mode',
      type: 'select',
      options: [
        { value: 'float', label: 'Float (network)' },
        { value: 'rise', label: 'Rise (bubbles)' },
        { value: 'warp', label: 'Warp (starfield)' },
      ],
    },
    { key: 'count', label: 'Count', type: 'range', min: 10, max: 400, step: 5 },
    PALETTE_CONTROL,
    { key: 'particleSize', label: 'Size', type: 'range', min: 0.5, max: 5, step: 0.1, unit: 'px' },
    { key: 'speed', label: 'Speed', type: 'range', min: 0, max: 4, step: 0.1 },
    { key: 'links', label: 'Link nearby particles', type: 'toggle' },
    { key: 'linkDistance', label: 'Link distance', type: 'range', min: 40, max: 240, step: 5, unit: 'px' },
    { key: 'pointer', label: 'Pointer', type: 'select', options: ['none', 'repel', 'attract'] },
    { key: 'base', label: 'Base colour', type: 'color' },
    CONTENT_CONTROL,
  ],
  code: (p) =>
    withContent(
      'ParticlesBackground',
      {
        mode: p.mode,
        count: p.count,
        palette: p.palette === 'mono' ? undefined : paletteCode(p.palette),
        particleSize: p.particleSize,
        speed: p.speed,
        links: p.links,
        linkDistance: p.links ? p.linkDistance : undefined,
        pointer: p.pointer,
        base: p.base || undefined,
      },
      { mode: 'float', count: 90, particleSize: 1.6, speed: 1, linkDistance: 120, pointer: 'repel', base: '#04050a' },
    ),
  props: [
    ['mode', "'float' | 'rise' | 'warp'", "'float'", 'Drifting dust, rising bubbles, or a starfield flying at you.'],
    ['count', 'number', '90', 'Number of particles (max 600). Links get costly above ~200.'],
    ['palette', 'string[]', "['#ffffff']", 'Particle colours (hex or rgb), used in turn.'],
    ['particleSize', 'number', '1.6', 'Radius in px; each particle varies around it.'],
    ['links / linkDistance', 'boolean / number', 'false / 120', 'Draw lines between particles closer than this (px).'],
    ['pointer', "'none' | 'repel' | 'attract'", "'repel'", 'What the pointer does to nearby particles. With links on, it links to them too.'],
    ['pointerRadius', 'number', '140', 'px.'],
    ...COMMON_PROPS.filter((r) => r[0] !== 'grain'),
  ],
};

export const WAVES_ENTRY = {
  slug: 'waves-background',
  name: 'Waves Background',
  tagline: 'Flowing waves on a canvas: dozens of thin lines moving together like silk, or hills of colour rolling along the bottom. Stops when off screen.',
  Demo: WavesDemo,
  fullBleed: true,
  stageHeight: STAGE,
  defaults: { appearance: 'lines', palette: 'northern', lineCount: 28, layers: 4, amplitude: 60, wavelength: 640, position: 0.62, spread: 4, strokeWidth: 1, opacity: 0.7, speed: 1, base: '#04050b', content: 'hero' },
  onChange: (key, value, values) =>
    key === 'appearance' ? { ...values, appearance: value, position: value === 'layers' ? 0.55 : 0.62, palette: value === 'layers' ? 'ocean' : 'northern' } : { ...values, [key]: value },
  controls: [
    { key: 'appearance', label: 'Appearance', type: 'select', options: ['lines', 'layers'] },
    PALETTE_CONTROL,
    { key: 'lineCount', label: 'Lines', type: 'range', min: 4, max: 80, step: 1 },
    { key: 'layers', label: 'Layers', type: 'range', min: 1, max: 6, step: 1 },
    { key: 'amplitude', label: 'Amplitude', type: 'range', min: 0, max: 200, step: 1, unit: 'px' },
    { key: 'wavelength', label: 'Wavelength', type: 'range', min: 120, max: 1600, step: 10, unit: 'px' },
    { key: 'position', label: 'Vertical position', type: 'range', min: 0.1, max: 0.95, step: 0.01 },
    { key: 'spread', label: 'Line spacing', type: 'range', min: 1, max: 16, step: 0.5, unit: 'px' },
    { key: 'strokeWidth', label: 'Line width', type: 'range', min: 0.5, max: 3, step: 0.25, unit: 'px' },
    { key: 'opacity', label: 'Opacity', type: 'range', min: 0.1, max: 1, step: 0.05 },
    { key: 'speed', label: 'Speed', type: 'range', min: 0, max: 4, step: 0.1 },
    { key: 'base', label: 'Base colour', type: 'color' },
    CONTENT_CONTROL,
  ],
  code: (p) => {
    const layers = p.appearance === 'layers';
    return withContent(
      'WavesBackground',
      {
        appearance: p.appearance,
        palette: paletteCode(p.palette),
        lineCount: layers ? p.layers : p.lineCount,
        amplitude: p.amplitude,
        wavelength: p.wavelength,
        position: p.position,
        spread: layers ? undefined : p.spread,
        strokeWidth: layers ? undefined : p.strokeWidth,
        opacity: p.opacity,
        speed: p.speed,
        base: p.base || undefined,
      },
      { appearance: 'lines', lineCount: 28, amplitude: 60, wavelength: 640, position: 0.6, spread: 4, strokeWidth: 1, opacity: 0.7, speed: 1, base: '#04050b' },
    );
  },
  props: [
    ['appearance', "'lines' | 'layers'", "'lines'", 'Thin lines like silk, or filled hills of colour.'],
    ['palette', 'string[]', 'WAVES_PALETTE', 'Colours across the width (lines), or one per layer.'],
    ['lineCount', 'number', '28', 'Lines, or layers (up to 6) with appearance="layers".'],
    ['amplitude / wavelength', 'number', '60 / 640', 'Height and length of a wave, px.'],
    ['position', 'number', '0.6', 'Vertical centre, 0 top … 1 bottom.'],
    ['spread / strokeWidth', 'number', '4 / 1', 'Spacing and width of the lines, px.'],
    ['opacity', 'number', '0.7', '0–1.'],
    ...COMMON_PROPS,
  ],
};


/* ---------- WebGL backgrounds ---------- */

const SHADER_PROPS = [
  ['speed', 'number', '1', '0 freezes it, 2 runs twice as fast.'],
  ['paused', 'boolean', 'false', 'Hold the animation. Reduce Motion draws a single still frame.'],
  ['resolution', 'number', 'varies', 'Share of the screen’s pixels the shader draws (0.5 = a quarter of the work). Smooth effects look the same at 0.6.'],
  ['grain', 'number', 'varies', 'Film grain, 0–1.'],
  ['children / className', '', '-', 'Content on top. className="absolute inset-0" makes it a layer behind content you already have.'],
];

/**
 * A page for a WebGL background. `defaults` keys are the component's prop names
 * (plus `content`), so the demo passes them straight through and the code tab
 * prints whichever differ from `baseline`.
 */
function shaderEntry({ slug, name, component, tagline, Demo, defaults, baseline, controls, props, palette }) {
  return {
    slug,
    name,
    tagline,
    Demo,
    fullBleed: true,
    stageHeight: STAGE,
    defaults: { ...defaults, content: defaults.content ?? 'hero' },
    controls: [...controls, { key: 'speed', label: 'Speed', type: 'range', min: 0, max: 3, step: 0.05 }, CONTENT_CONTROL],
    code: (p) => {
      // eslint-disable-next-line no-unused-vars
      const { content, palette: pal, ...rest } = p;
      return withContent(component, { ...(palette ? { palette: pal === palette ? undefined : paletteCode(pal) } : {}), ...rest, base: rest.base || undefined }, { speed: 1, ...baseline });
    },
    props: [...props, ...SHADER_PROPS],
  };
}

const PALETTE_ROW = (def) => ['palette', 'string[]', def, 'Up to 6 colours.'];
const BASE_ROW = (def) => ['base', 'string', `'${def}'`, 'The darkest colour, between the light.'];

export const SILK_ENTRY = shaderEntry({
  slug: 'silk-background',
  name: 'Silk Background',
  component: 'SilkBackground',
  tagline: 'Satin cloth in one colour: soft folds catching glossy highlights, slowly flowing. The light follows the pointer across the folds, and a press sends a ripple through the cloth.',
  Demo: SilkDemo,
  defaults: { color: '#7c5cff', base: '#05040a', scale: 1, angle: -25, sheen: 0.9, depth: 1, interactive: true, speed: 1, content: 'card' },
  baseline: { color: '#7c5cff', base: '#05040a', scale: 1, angle: -25, sheen: 0.9, depth: 1, interactive: true },
  controls: [
    { key: 'color', label: 'Colour', type: 'color' },
    { key: 'base', label: 'Shadow colour', type: 'color' },
    { key: 'scale', label: 'Fold size', type: 'range', min: 0.3, max: 3, step: 0.05 },
    { key: 'angle', label: 'Angle', type: 'range', min: -90, max: 90, step: 1, unit: '°' },
    { key: 'sheen', label: 'Sheen', type: 'range', min: 0, max: 2, step: 0.05 },
    { key: 'depth', label: 'Depth', type: 'range', min: 0, max: 3, step: 0.05 },
    { key: 'interactive', label: 'Light follows the pointer', type: 'toggle' },
  ],
  props: [
    ['color', 'string', "'#7c5cff'", 'Colour of the silk.'],
    BASE_ROW('#05040a'),
    ['scale / angle', 'number', '1 / -25', 'Size and direction (degrees) of the folds.'],
    ['sheen / depth', 'number', '0.9 / 1', 'Strength of the highlights, and how deep the folds look.'],
    ['interactive', 'boolean', 'true', 'The light follows the pointer.'],
  ],
});

export const LIQUID_ENTRY = shaderEntry({
  slug: 'liquid-background',
  name: 'Liquid Background',
  component: 'LiquidBackground',
  tagline: 'Swirling liquid colour, folding into itself forever. The pointer stirs it like a spoon and a press drops a ring into it. Put glass on top and watch it bend.',
  Demo: LiquidDemo,
  palette: 'ether',
  defaults: { palette: 'ether', base: '#04030a', scale: 1, swirl: 1, intensity: 1, flow: 1, speed: 1 },
  baseline: { base: '#04030a', scale: 1, swirl: 1, intensity: 1, flow: 1 },
  controls: [
    PALETTE_CONTROL,
    { key: 'base', label: 'Base colour', type: 'color' },
    { key: 'scale', label: 'Swirl size', type: 'range', min: 0.3, max: 3, step: 0.05 },
    { key: 'swirl', label: 'Pointer stir', type: 'range', min: 0, max: 3, step: 0.05 },
    { key: 'intensity', label: 'Intensity', type: 'range', min: 0.2, max: 1.5, step: 0.05 },
    { key: 'flow', label: 'Churn', type: 'range', min: 0, max: 3, step: 0.05 },
  ],
  props: [
    PALETTE_ROW('LIQUID_PALETTE'),
    BASE_ROW('#04030a'),
    ['scale', 'number', '1', 'Size of the swirls (smaller = bigger).'],
    ['swirl', 'number', '1', 'How hard the pointer stirs, 0–3.'],
    ['intensity / flow', 'number', '1 / 1', 'How much colour, and how fast it folds.'],
  ],
});

export const IRIDESCENT_ENTRY = shaderEntry({
  slug: 'iridescent-background',
  name: 'Iridescent Background',
  component: 'IridescentBackground',
  tagline: 'Oil on water: a flowing surface whose colour runs through the spectrum, tinted by one colour. The pointer stretches the surface; a press sends a ring across it.',
  Demo: IridescentDemo,
  defaults: { color: '#9fb4ff', amount: 0.85, scale: 1, stir: 1, speed: 1 },
  baseline: { color: '#9fb4ff', amount: 0.85, scale: 1, stir: 1 },
  controls: [
    { key: 'color', label: 'Tint', type: 'color' },
    { key: 'amount', label: 'Rainbow', type: 'range', min: 0, max: 1, step: 0.01 },
    { key: 'scale', label: 'Pattern size', type: 'range', min: 0.3, max: 3, step: 0.05 },
    { key: 'stir', label: 'Pointer stretch', type: 'range', min: 0, max: 3, step: 0.05 },
  ],
  props: [
    ['color', 'string', "'#9fb4ff'", 'Tint.'],
    ['amount', 'number', '0.85', 'How rainbow it is: 0 is just the tint.'],
    ['scale / stir', 'number', '1 / 1', 'Size of the pattern, and how much the pointer stretches it.'],
  ],
});

export const LIGHT_RAYS_ENTRY = shaderEntry({
  slug: 'light-rays-background',
  name: 'Light Rays Background',
  component: 'LightRaysBackground',
  tagline: 'Volumetric light pouring in from an edge or a corner, flickering softly, with dust drifting through it. The beam leans towards the pointer like a searchlight.',
  Demo: LightRaysDemo,
  defaults: { color: '#cfe6ff', base: '#020308', origin: 'top', spread: 0.35, density: 1, intensity: 1, length: 1, follow: 0.6, dust: true, speed: 1 },
  baseline: { color: '#cfe6ff', base: '#020308', origin: 'top', spread: 0.35, density: 1, intensity: 1, length: 1, follow: 0.6, dust: true },
  controls: [
    { key: 'color', label: 'Colour', type: 'color' },
    { key: 'base', label: 'Base colour', type: 'color' },
    { key: 'origin', label: 'Comes from', type: 'select', options: ['top', 'top-left', 'top-right', 'left', 'right', 'bottom'] },
    { key: 'spread', label: 'Beam width', type: 'range', min: 0.05, max: 1, step: 0.01 },
    { key: 'density', label: 'Shafts', type: 'range', min: 0.2, max: 3, step: 0.05 },
    { key: 'intensity', label: 'Intensity', type: 'range', min: 0.1, max: 2, step: 0.05 },
    { key: 'length', label: 'Reach', type: 'range', min: 0.3, max: 3, step: 0.05 },
    { key: 'follow', label: 'Lean towards the pointer', type: 'range', min: 0, max: 1, step: 0.05 },
    { key: 'dust', label: 'Dust', type: 'toggle' },
  ],
  props: [
    ['color', 'string', "'#cfe6ff'", 'Colour of the light.'],
    BASE_ROW('#020308'),
    ['origin', "'top' | 'top-left' | 'top-right' | 'left' | 'right' | 'bottom'", "'top'", 'Where the light comes from.'],
    ['spread / density', 'number', '0.35 / 1', 'Width of the beam (0–1), and how many separate shafts.'],
    ['intensity / length', 'number', '1 / 1', 'Brightness, and how far the light reaches.'],
    ['follow', 'number', '0.6', 'How far the beam leans towards the pointer, 0–1.'],
    ['dust', 'boolean', 'true', 'Specks floating in the light.'],
  ],
});

export const AURORA_ENTRY = shaderEntry({
  slug: 'aurora-background',
  name: 'Aurora Background',
  component: 'AuroraBackground',
  tagline: 'Northern lights: curtains of light with a sharp lower hem and rays rising from it, rippling across a starry night sky.',
  Demo: AuroraDemo,
  palette: 'aurora',
  defaults: { palette: 'aurora', base: '#02030a', intensity: 1, height: 0.45, wave: 1, stars: true, speed: 1 },
  baseline: { base: '#02030a', intensity: 1, height: 0.45, wave: 1, stars: true },
  controls: [
    PALETTE_CONTROL,
    { key: 'base', label: 'Sky colour', type: 'color' },
    { key: 'intensity', label: 'Intensity', type: 'range', min: 0.2, max: 2, step: 0.05 },
    { key: 'height', label: 'Height', type: 'range', min: 0.1, max: 0.9, step: 0.01 },
    { key: 'wave', label: 'Ripple', type: 'range', min: 0, max: 2, step: 0.05 },
    { key: 'stars', label: 'Stars', type: 'toggle' },
  ],
  props: [
    PALETTE_ROW('AURORA_PALETTE'),
    BASE_ROW('#02030a'),
    ['intensity', 'number', '1', '0–2.'],
    ['height', 'number', '0.45', 'Where the curtains hang, 0 bottom … 1 top.'],
    ['wave', 'number', '1', 'How much the curtains ripple.'],
    ['stars', 'boolean', 'true', 'Twinkling stars in the sky.'],
  ],
});

export const ORB_ENTRY = shaderEntry({
  slug: 'orb-background',
  name: 'Orb Background',
  component: 'OrbBackground',
  tagline: 'A living orb: a ring of light with plasma swirling inside, wobbling and stretching towards the pointer. A press makes it flare. The centrepiece for an AI product or a launch.',
  Demo: OrbDemo,
  palette: 'orb',
  defaults: { palette: 'orb', base: '#030208', size: 0.3, ringWidth: 1, intensity: 1, reach: 1, speed: 1, content: 'none' },
  baseline: { base: '#030208', size: 0.3, ringWidth: 1, intensity: 1, reach: 1 },
  controls: [
    PALETTE_CONTROL,
    { key: 'base', label: 'Base colour', type: 'color' },
    { key: 'size', label: 'Size', type: 'range', min: 0.08, max: 0.6, step: 0.01 },
    { key: 'ringWidth', label: 'Rim width', type: 'range', min: 0.3, max: 4, step: 0.05 },
    { key: 'intensity', label: 'Intensity', type: 'range', min: 0.2, max: 2, step: 0.05 },
    { key: 'reach', label: 'Reach for the pointer', type: 'range', min: 0, max: 2, step: 0.05 },
  ],
  props: [
    PALETTE_ROW('ORB_PALETTE'),
    BASE_ROW('#030208'),
    ['size / ringWidth', 'number', '0.3 / 1', 'Ring radius (share of the shorter side) and width of the bright rim.'],
    ['intensity', 'number', '1', '0–2.'],
    ['reach', 'number', '1', 'How far it stretches towards the pointer.'],
    ['offset', '[number, number]', '[0, 0]', 'Move the orb, in shares of the shorter side.'],
  ],
});

export const TUNNEL_ENTRY = shaderEntry({
  slug: 'tunnel-background',
  name: 'Tunnel Background',
  component: 'TunnelBackground',
  tagline: 'A tunnel of light: streaks rushing past from a vanishing point, like the jump to hyperspace. The vanishing point drifts with the pointer.',
  Demo: TunnelDemo,
  palette: 'ocean',
  defaults: { palette: 'ocean', base: '#010106', density: 1, streak: 1, intensity: 1, follow: 1, speed: 1 },
  baseline: { base: '#010106', density: 1, streak: 1, intensity: 1, follow: 1 },
  controls: [
    PALETTE_CONTROL,
    { key: 'base', label: 'Base colour', type: 'color' },
    { key: 'density', label: 'Lanes', type: 'range', min: 0.3, max: 3, step: 0.05 },
    { key: 'streak', label: 'Streak length', type: 'range', min: 0.3, max: 2, step: 0.05 },
    { key: 'intensity', label: 'Intensity', type: 'range', min: 0.2, max: 2, step: 0.05 },
    { key: 'follow', label: 'Follow the pointer', type: 'range', min: 0, max: 1, step: 0.05 },
  ],
  props: [
    PALETTE_ROW('TUNNEL_PALETTE'),
    BASE_ROW('#010106'),
    ['density / streak', 'number', '1 / 1', 'How many lanes of light, and how long the streaks are.'],
    ['intensity', 'number', '1', '0–2.'],
    ['follow', 'number', '1', 'How far the vanishing point follows the pointer.'],
  ],
});

export const DOT_FIELD_ENTRY = shaderEntry({
  slug: 'dot-field-background',
  name: 'Dot Field Background',
  component: 'DotFieldBackground',
  tagline: 'A field of dots with a lens under the pointer: the dots there swell, bulge outwards and light up, as if seen through glass. Press anywhere to send a shockwave across the field.',
  Demo: DotFieldDemo,
  palette: 'candy',
  defaults: { palette: 'candy', base: '#040409', spacing: 22, dotSize: 1.4, lensSize: 150, strength: 1, brightness: 0.32, ripple: true, speed: 1 },
  baseline: { base: '#040409', spacing: 22, dotSize: 1.4, lensSize: 150, strength: 1, brightness: 0.32, ripple: true },
  controls: [
    PALETTE_CONTROL,
    { key: 'base', label: 'Base colour', type: 'color' },
    { key: 'spacing', label: 'Spacing', type: 'range', min: 8, max: 60, step: 1, unit: 'px' },
    { key: 'dotSize', label: 'Dot size', type: 'range', min: 0.5, max: 6, step: 0.1, unit: 'px' },
    { key: 'lensSize', label: 'Lens size', type: 'range', min: 40, max: 400, step: 5, unit: 'px' },
    { key: 'strength', label: 'Lens strength', type: 'range', min: 0, max: 2, step: 0.05 },
    { key: 'brightness', label: 'Resting brightness', type: 'range', min: 0.05, max: 1, step: 0.01 },
    { key: 'ripple', label: 'Shockwave on press', type: 'toggle' },
  ],
  props: [
    PALETTE_ROW('DOT_FIELD_PALETTE'),
    BASE_ROW('#040409'),
    ['spacing / dotSize', 'number', '22 / 1.4', 'px between dots, and dot radius.'],
    ['lensSize / strength', 'number', '150 / 1', 'Radius (px) and strength of the lens under the pointer.'],
    ['brightness', 'number', '0.32', 'Brightness of dots outside the lens.'],
    ['ripple', 'boolean', 'true', 'A shockwave on every press.'],
  ],
});

export const PLASMA_ENTRY = shaderEntry({
  slug: 'plasma-background',
  name: 'Plasma Background',
  component: 'PlasmaBackground',
  tagline: 'Molten plasma: glowing folds of colour that swell and twist, with bright ridges where they peak. The pointer pulls the folds towards it.',
  Demo: PlasmaDemo,
  palette: 'plasma',
  defaults: { palette: 'plasma', base: '#05020c', scale: 1, intensity: 1, glow: 1, warp: 1, speed: 1 },
  baseline: { base: '#05020c', scale: 1, intensity: 1, glow: 1, warp: 1 },
  controls: [
    PALETTE_CONTROL,
    { key: 'base', label: 'Base colour', type: 'color' },
    { key: 'scale', label: 'Fold size', type: 'range', min: 0.3, max: 3, step: 0.05 },
    { key: 'intensity', label: 'Intensity', type: 'range', min: 0.2, max: 1.5, step: 0.05 },
    { key: 'glow', label: 'Ridge glow', type: 'range', min: 0, max: 3, step: 0.05 },
    { key: 'warp', label: 'Pointer pull', type: 'range', min: 0, max: 3, step: 0.05 },
  ],
  props: [
    PALETTE_ROW('PLASMA_PALETTE'),
    BASE_ROW('#05020c'),
    ['scale / intensity', 'number', '1 / 1', 'Size of the folds, and how much colour.'],
    ['glow', 'number', '1', 'Brightness of the ridges, 0–3.'],
    ['warp', 'number', '1', 'How strongly the pointer pulls the folds.'],
  ],
});

export const GALAXY_ENTRY = shaderEntry({
  slug: 'galaxy-background',
  name: 'Galaxy Background',
  component: 'GalaxyBackground',
  tagline: 'A spiral galaxy turning in a field of twinkling stars: glowing arms full of stars and a bright core. Three depths of stars drift with the pointer for a sense of space.',
  Demo: GalaxyDemo,
  palette: 'galaxy',
  defaults: { palette: 'galaxy', base: '#010108', arms: 2, twist: 1, density: 1, core: 1, tilt: 0.6, parallax: 1, speed: 1 },
  baseline: { base: '#010108', arms: 2, twist: 1, density: 1, core: 1, tilt: 0.6, parallax: 1 },
  controls: [
    PALETTE_CONTROL,
    { key: 'base', label: 'Space colour', type: 'color' },
    { key: 'arms', label: 'Arms', type: 'range', min: 1, max: 6, step: 1 },
    { key: 'twist', label: 'Twist', type: 'range', min: 0.2, max: 3, step: 0.05 },
    { key: 'density', label: 'Arm brightness', type: 'range', min: 0, max: 2, step: 0.05 },
    { key: 'core', label: 'Core', type: 'range', min: 0, max: 2, step: 0.05 },
    { key: 'tilt', label: 'Face-on', type: 'range', min: 0.15, max: 1, step: 0.01 },
    { key: 'parallax', label: 'Pointer depth', type: 'range', min: 0, max: 3, step: 0.05 },
  ],
  props: [
    PALETTE_ROW('GALAXY_PALETTE'),
    BASE_ROW('#010108'),
    ['arms / twist', 'number', '2 / 1', 'Number of spiral arms and how tightly they wind.'],
    ['density / core', 'number', '1 / 1', 'Brightness of the arms and of the core.'],
    ['tilt', 'number', '0.6', '1 = seen face-on, smaller = tipped away.'],
    ['parallax', 'number', '1', 'How much the stars drift with the pointer.'],
  ],
});

export const CAUSTICS_ENTRY = shaderEntry({
  slug: 'caustics-background',
  name: 'Caustics Background',
  component: 'CausticsBackground',
  tagline: 'Sunlight on the floor of a pool: a shifting web of bright lines over deep water. The pointer makes ripples and a press drops a stone. Beautiful under clear glass.',
  Demo: CausticsDemo,
  defaults: { color: '#bff4ff', deep: '#022a4a', scale: 1, intensity: 1, ripple: 1, speed: 1, content: 'card' },
  baseline: { color: '#bff4ff', deep: '#022a4a', scale: 1, intensity: 1, ripple: 1 },
  controls: [
    { key: 'color', label: 'Light', type: 'color' },
    { key: 'deep', label: 'Water', type: 'color' },
    { key: 'scale', label: 'Web size', type: 'range', min: 0.3, max: 3, step: 0.05 },
    { key: 'intensity', label: 'Intensity', type: 'range', min: 0.2, max: 2, step: 0.05 },
    { key: 'ripple', label: 'Ripples', type: 'range', min: 0, max: 2, step: 0.05 },
  ],
  props: [
    ['color / deep', 'string', "'#bff4ff' / '#022a4a'", 'Colour of the light, and of the water.'],
    ['scale / intensity', 'number', '1 / 1', 'Size of the web, and its brightness.'],
    ['ripple', 'number', '1', 'Ripples from the pointer and from presses.'],
  ],
});

export const RETRO_GRID_ENTRY = shaderEntry({
  slug: 'retro-grid-background',
  name: 'Retro Grid Background',
  component: 'RetroGridBackground',
  tagline: 'Synthwave: a neon grid rushing towards you under a striped sun on the horizon, with stars in the sky. The camera sways with the pointer.',
  Demo: RetroGridDemo,
  defaults: { gridColor: '#ff3bd4', sunTop: '#ffd84d', sunBottom: '#ff3b8d', sky: '#2a0a4a', base: '#05010d', horizon: 0.42, cells: 1, sunSize: 0.22, glow: 1, speed: 1 },
  baseline: { gridColor: '#ff3bd4', sunTop: '#ffd84d', sunBottom: '#ff3b8d', sky: '#2a0a4a', base: '#05010d', horizon: 0.42, cells: 1, sunSize: 0.22, glow: 1 },
  controls: [
    { key: 'gridColor', label: 'Grid', type: 'color' },
    { key: 'sunTop', label: 'Sun top', type: 'color' },
    { key: 'sunBottom', label: 'Sun bottom', type: 'color' },
    { key: 'sky', label: 'Horizon sky', type: 'color' },
    { key: 'base', label: 'Floor / night', type: 'color' },
    { key: 'horizon', label: 'Horizon', type: 'range', min: 0.15, max: 0.8, step: 0.01 },
    { key: 'cells', label: 'Grid density', type: 'range', min: 0.3, max: 3, step: 0.05 },
    { key: 'sunSize', label: 'Sun size', type: 'range', min: 0, max: 0.45, step: 0.01 },
    { key: 'glow', label: 'Glow', type: 'range', min: 0.2, max: 2, step: 0.05 },
  ],
  props: [
    ['gridColor', 'string', "'#ff3bd4'", 'Colour of the grid lines.'],
    ['sunTop / sunBottom / sky', 'string', 'yellow / pink / purple', 'The sun’s gradient and the sky above the horizon.'],
    BASE_ROW('#05010d'),
    ['horizon / cells / sunSize', 'number', '0.42 / 1 / 0.22', 'Height of the horizon, grid density, sun radius (0 hides it).'],
    ['glow', 'number', '1', '0–2.'],
  ],
});

export const LIGHTNING_ENTRY = shaderEntry({
  slug: 'lightning-background',
  name: 'Lightning Background',
  component: 'LightningBackground',
  tagline: 'A storm: branching lightning strikes somewhere new every few seconds, flickering and lighting the clouds from inside. Press anywhere to call a bolt down right there.',
  Demo: LightningDemo,
  defaults: { color: '#c9d8ff', base: '#03040a', interval: 3.2, intensity: 1, branches: 2, clouds: 1, speed: 1 },
  baseline: { color: '#c9d8ff', base: '#03040a', interval: 3.2, intensity: 1, branches: 2, clouds: 1 },
  controls: [
    { key: 'color', label: 'Colour', type: 'color' },
    { key: 'base', label: 'Sky', type: 'color' },
    { key: 'interval', label: 'Between strikes', type: 'range', min: 0.6, max: 10, step: 0.1, unit: 's' },
    { key: 'intensity', label: 'Intensity', type: 'range', min: 0.2, max: 2, step: 0.05 },
    { key: 'branches', label: 'Forks', type: 'range', min: 0, max: 3, step: 1 },
    { key: 'clouds', label: 'Clouds', type: 'range', min: 0, max: 2, step: 0.05 },
  ],
  props: [
    ['color', 'string', "'#c9d8ff'", 'Colour of the bolts and the flash.'],
    BASE_ROW('#03040a'),
    ['interval', 'number', '3.2', 'Seconds between strikes.'],
    ['intensity / branches', 'number', '1 / 2', 'Brightness, and forks per bolt (0–3).'],
    ['clouds', 'number', '1', '0 hides the clouds.'],
  ],
});

export const GLYPH_RAIN_ENTRY = shaderEntry({
  slug: 'glyph-rain-background',
  name: 'Glyph Rain Background',
  component: 'GlyphRainBackground',
  tagline: 'Columns of glyphs pouring down a terminal, bright at the front and fading behind. Columns near the pointer speed up and glow. Katakana, Latin, binary, hex — or your own characters.',
  Demo: GlyphRainDemo,
  palette: 'terminal',
  defaults: { palette: 'terminal', glyphs: 'katakana', headColor: '#e8fff0', base: '#020604', fontSize: 16, density: 0.85, trail: 0.075, interactive: true, speed: 1 },
  baseline: { glyphs: 'katakana', headColor: '#e8fff0', base: '#020604', fontSize: 16, density: 0.85, trail: 0.075, interactive: true },
  controls: [
    PALETTE_CONTROL,
    { key: 'glyphs', label: 'Glyphs', type: 'select', options: ['katakana', 'latin', 'binary', 'hex', 'symbols'] },
    { key: 'headColor', label: 'Leading glyph', type: 'color' },
    { key: 'base', label: 'Background', type: 'color' },
    { key: 'fontSize', label: 'Size', type: 'range', min: 8, max: 36, step: 1, unit: 'px' },
    { key: 'density', label: 'Density', type: 'range', min: 0.1, max: 1, step: 0.05 },
    { key: 'trail', label: 'Tail fade', type: 'range', min: 0.02, max: 0.3, step: 0.005 },
    { key: 'interactive', label: 'Pointer speeds it up', type: 'toggle' },
  ],
  props: [
    ['glyphs', "'katakana' | 'latin' | 'binary' | 'hex' | 'symbols' | string", "'katakana'", 'A set name, or your own characters.'],
    ['palette / headColor', 'string[] / string', "green / '#e8fff0'", 'Tail colours, and the bright leading glyph.'],
    BASE_ROW('#020604'),
    ['fontSize / density / trail', 'number', '16 / 0.85 / 0.075', 'Glyph size (px), share of raining columns, and how fast tails fade.'],
    ['interactive', 'boolean', 'true', 'Columns near the pointer speed up and glow.'],
  ],
});
