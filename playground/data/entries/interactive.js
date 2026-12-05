import { GlassDockDemo } from '../../demos/GlassDockDemo';
import { GlassLensDemo } from '../../demos/GlassLensDemo';
import { RingGalleryDemo } from '../../demos/RingGalleryDemo';
import { TiltCardDemo } from '../../demos/TiltCardDemo';
import { imp, jsx } from '../../lib/codegen';
import { GLASS_PROPS, glassControls, glassValues, pickGlass } from '../glass';

/* Interactive: things that answer the pointer. */

export const DOCK_ENTRY = {
  slug: 'glass-dock',
  name: 'Glass Dock',
  tagline: 'A macOS-style dock on liquid glass. Icons swell as the pointer passes and their neighbours make room, a label floats above the one you’re on, and a dot marks the open apps. Press one to “open” it.',
  Demo: GlassDockDemo,
  defaults: glassValues({ size: 52, magnification: 1.75, distance: 150, gap: 10, showLabels: true, thickness: 16, refraction: 55 }),
  controls: [
    { key: 'size', label: 'Icon size', type: 'range', min: 32, max: 80, step: 1, unit: 'px' },
    { key: 'magnification', label: 'Magnification', type: 'range', min: 1, max: 2.5, step: 0.05 },
    { key: 'distance', label: 'Reach', type: 'range', min: 60, max: 320, step: 5, unit: 'px' },
    { key: 'gap', label: 'Gap', type: 'range', min: 0, max: 24, step: 1, unit: 'px' },
    { key: 'showLabels', label: 'Labels', type: 'toggle' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassDock') +
    "const apps = [\n  { id: 'home', label: 'Home', icon: <House />, background: 'linear-gradient(160deg, #5ac8fa, #0a84ff)', active: true },\n  { id: 'music', label: 'Music', icon: <Music />, background: 'linear-gradient(160deg, #ff6482, #ff2d55)' },\n];\n\n" +
    jsx('GlassDock', { items: { raw: 'apps' }, size: p.size, magnification: p.magnification, distance: p.distance, gap: p.gap, showLabels: p.showLabels ? undefined : { raw: 'false' }, onSelect: { raw: '(app) => open(app.id)' }, ...pickGlass(p) }, null, { size: 50, magnification: 1.75, distance: 150, gap: 10 }),
  props: [
    ['items', '{ id?, label, icon, href?, onClick?, active?, background? }[]', '[]', 'active shows the dot; background is CSS for the icon tile (an app-icon gradient).'],
    ['size', 'number', '50', 'px icon size at rest.'],
    ['magnification', 'number', '1.75', 'Scale of the icon under the pointer.'],
    ['distance', 'number', '150', 'px over which neighbours grow too.'],
    ['gap', 'number', '10', 'px between icons.'],
    ['showLabels', 'boolean', 'true', 'Label above the hovered or focused icon.'],
    ['onSelect', '(item, index, event) => void', '-', 'Any icon pressed.'],
    ['linkAs', 'ElementType', "'a'", 'For items with href, e.g. a router Link.'],
    ['classNames', 'object', '-', 'item, tile, label, dot.'],
    ...GLASS_PROPS,
  ],
};

export const TILT_CARD_ENTRY = {
  slug: 'glass-tilt-card',
  name: 'Glass Tilt Card',
  tagline: 'A glass card that tilts towards the pointer in 3D, with a glossy glare that follows it and holographic foil that shifts colour as it turns — like a trading card or a membership pass. It springs back flat when you leave.',
  Demo: TiltCardDemo,
  defaults: glassValues({ maxTilt: 14, hoverScale: 1.04, glare: true, glareOpacity: 0.45, holo: true, holoOpacity: 0.45, perspective: 900, thickness: 18, refraction: 55 }),
  controls: [
    { key: 'maxTilt', label: 'Tilt', type: 'range', min: 0, max: 35, step: 1, unit: '°' },
    { key: 'hoverScale', label: 'Lift', type: 'range', min: 1, max: 1.15, step: 0.01 },
    { key: 'glare', label: 'Glare', type: 'toggle' },
    { key: 'glareOpacity', label: 'Glare strength', type: 'range', min: 0, max: 1, step: 0.05 },
    { key: 'holo', label: 'Holographic foil', type: 'toggle' },
    { key: 'holoOpacity', label: 'Foil strength', type: 'range', min: 0, max: 1, step: 0.05 },
    { key: 'perspective', label: 'Perspective', type: 'range', min: 300, max: 2000, step: 50, unit: 'px' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassTiltCard') +
    jsx(
      'GlassTiltCard',
      { maxTilt: p.maxTilt, hoverScale: p.hoverScale, glare: p.glare ? undefined : { raw: 'false' }, glareOpacity: p.glareOpacity, holo: p.holo, holoOpacity: p.holo ? p.holoOpacity : undefined, perspective: p.perspective, ...pickGlass(p) },
      '<img src="/cover.jpg" alt="" />\n  <h3>Midnight Tide</h3>',
      { maxTilt: 14, hoverScale: 1.03, glareOpacity: 0.4, holoOpacity: 0.45, perspective: 900 },
    ),
  props: [
    ['maxTilt', 'number', '14', 'Degrees at the edges.'],
    ['hoverScale', 'number', '1.03', 'Lift while the pointer is over it.'],
    ['glare / glareOpacity', 'boolean / number', 'true / 0.4', 'Glossy light under the pointer.'],
    ['holo / holoOpacity', 'boolean / number', 'false / 0.45', 'Holographic foil that shifts colour as the card turns.'],
    ['perspective', 'number', '900', 'px. Smaller is more dramatic.'],
    ['as', 'ElementType', "'div'", 'Element for the card (a, button, Link…).'],
    ['classNames', 'object', '-', 'card, glare, holo.'],
    ...GLASS_PROPS,
  ],
};

export const LENS_ENTRY = {
  slug: 'glass-lens',
  name: 'Glass Lens',
  tagline: 'A drop of liquid glass that follows the pointer over anything, bending and colour-fringing what’s underneath like a magnifier. Only glassform can do this one: it is the real refraction engine, so every glass setting applies.',
  Demo: GlassLensDemo,
  fullBleed: true,
  stageHeight: 'h-[520px] sm:h-[580px]',
  defaults: glassValues({ size: 180, ease: 0.18, always: true, hideCursor: false, variant: 'clear', blur: 0, thickness: 54, refraction: 70, chromatic: 0.2, shadow: 0.35, material: undefined }),
  controls: [
    { key: 'size', label: 'Size', type: 'range', min: 60, max: 360, step: 2, unit: 'px' },
    { key: 'ease', label: 'Follow speed', type: 'range', min: 0.03, max: 1, step: 0.01 },
    { key: 'always', label: 'Stay when the pointer leaves', type: 'toggle' },
    { key: 'hideCursor', label: 'Hide the pointer', type: 'toggle' },
    ...glassControls('material'),
  ],
  code: (p) =>
    imp('GlassLens') +
    jsx('GlassLens', { size: p.size, ease: p.ease, always: p.always || undefined, hideCursor: p.hideCursor || undefined, ...pickGlass(p), material: undefined }, '<img src="/poster.jpg" alt="" />\n  <h1>Liquid Glass</h1>', {
      size: 170,
      ease: 0.18,
      variant: 'clear',
      blur: 0,
      thickness: 51,
      refraction: 70,
      chromatic: 0.2,
      shadow: 0.35,
    }),
  props: [
    ['children', 'ReactNode', '-', 'What the lens moves over.'],
    ['size', 'number', '170', 'px diameter.'],
    ['ease', 'number', '0.18', 'How quickly it catches up with the pointer, 0–1.'],
    ['always', 'boolean', 'false', 'Stay visible (parked in the middle) when the pointer is away.'],
    ['hideCursor', 'boolean', 'false', 'Hide the pointer over the content.'],
    ['thickness / refraction / chromatic', 'number', '0.3 × size / 70 / 0.2', 'A thick rim bends the whole drop; chromatic adds the rainbow edge. Bending needs a Chromium browser.'],
    ['classNames', 'object', '-', 'lens.'],
    ...GLASS_PROPS.filter((r) => !['thickness', 'refraction', 'chromatic', 'material'].includes(r[0])),
  ],
};

export const RING_GALLERY_ENTRY = {
  slug: 'ring-gallery',
  name: 'Ring Gallery',
  tagline: 'A 3D ring of photos or cards turning slowly in space. Drag or swipe and it spins with momentum, then settles with one facing you; arrow keys step it. The far side dims away.',
  Demo: RingGalleryDemo,
  stageHeight: 'h-[560px] sm:h-[600px]',
  defaults: { itemWidth: 190, itemHeight: 270, gap: 28, itemRadius: 20, tilt: -6, autoRotate: 10, snap: true, backOpacity: 0.2 },
  controls: [
    { key: 'itemWidth', label: 'Card width', type: 'range', min: 100, max: 320, step: 2, unit: 'px' },
    { key: 'itemHeight', label: 'Card height', type: 'range', min: 120, max: 400, step: 2, unit: 'px' },
    { key: 'gap', label: 'Gap', type: 'range', min: 0, max: 120, step: 2, unit: 'px' },
    { key: 'itemRadius', label: 'Radius', type: 'range', min: 0, max: 48, step: 1, unit: 'px' },
    { key: 'tilt', label: 'Camera tilt', type: 'range', min: -30, max: 30, step: 1, unit: '°' },
    { key: 'autoRotate', label: 'Turns by itself', type: 'range', min: 0, max: 60, step: 1, unit: '°/s' },
    { key: 'snap', label: 'Settle facing you', type: 'toggle' },
    { key: 'backOpacity', label: 'Far side opacity', type: 'range', min: 0, max: 1, step: 0.05 },
  ],
  code: (p) =>
    imp('RingGallery') +
    jsx(
      'RingGallery',
      { items: { raw: 'photos' }, itemWidth: p.itemWidth, itemHeight: p.itemHeight, gap: p.gap, itemRadius: p.itemRadius, tilt: p.tilt, autoRotate: p.autoRotate, snap: p.snap ? undefined : { raw: 'false' }, backOpacity: p.backOpacity, onActiveChange: { raw: 'setActive' } },
      null,
      { itemWidth: 200, itemHeight: 280, gap: 24, itemRadius: 20, tilt: -6, autoRotate: 10, backOpacity: 0.25 },
    ),
  props: [
    ['items', 'any[]', '[]', 'Image URLs, or anything with renderItem.'],
    ['renderItem', '(item, index) => ReactNode', 'the image', 'Custom card content.'],
    ['itemWidth / itemHeight', 'number', '200 / 280', 'px.'],
    ['gap / itemRadius', 'number', '24 / 20', 'px between cards around the ring, and corner radius.'],
    ['tilt / perspective', 'number', '-6 / 1400', 'Camera tilt (degrees) and perspective (px).'],
    ['autoRotate', 'number', '10', 'Degrees per second when idle; it waits a moment after you let go. Off with Reduce Motion.'],
    ['draggable / snap', 'boolean', 'true / true', 'Drag with momentum; settle with an item facing you.'],
    ['backOpacity', 'number', '0.25', 'Opacity of cards facing away.'],
    ['onActiveChange', '(index) => void', '-', 'The card facing you changed.'],
    ['apiRef', 'Ref<{ next, prev, goTo }>', '-', 'Turn it from your own buttons.'],
    ['classNames', 'object', '-', 'ring, item.'],
  ],
};
