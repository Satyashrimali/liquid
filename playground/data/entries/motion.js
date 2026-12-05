import { HorizontalScrollDemo } from '../../demos/HorizontalScrollDemo';
import { MarqueeDemo } from '../../demos/MarqueeDemo';
import { ParallaxDemo } from '../../demos/ParallaxDemo';
import { RevealDemo } from '../../demos/RevealDemo';
import { ScrollProgressDemo } from '../../demos/ScrollProgressDemo';
import { ScrollShowcaseDemo } from '../../demos/ScrollShowcaseDemo';
import { ScrollStackDemo } from '../../demos/ScrollStackDemo';
import { ScrollMaskDemo } from '../../demos/ScrollMaskDemo';
import { ScrollTiltDemo } from '../../demos/ScrollTiltDemo';
import { ScrollTimelineDemo } from '../../demos/ScrollTimelineDemo';
import { ParallaxColumnsDemo } from '../../demos/ParallaxColumnsDemo';
import { ScrollZoomDemo } from '../../demos/ScrollZoomDemo';
import { TextRevealDemo } from '../../demos/TextRevealDemo';
import { imp, jsx } from '../../lib/codegen';
import { GLASS_PROPS, glassControls, glassValues, pickGlass } from '../glass';
import { PALETTE_CONTROL, paletteCode } from '../palettes';

/* Motion & scroll: entrances, scroll-linked effects and pinned product-page sections. */

const STAGE = 'h-[560px] sm:h-[600px]';
const SCROLL_CONTAINER_ROW = ['scrollContainer', 'Ref | Element', 'window', 'The scrolling element to follow. Leave it out on a normal page; set it when the content scrolls inside a box (as in this preview).'];

export const REVEAL_ENTRY = {
  slug: 'reveal',
  name: 'Reveal',
  tagline: 'Animate anything in as it scrolls into view — the entrance on every product page. Fade, rise, slide, zoom, blur, flip or wipe; stagger a grid of cards so they arrive one after another. Everything just fades with Reduce Motion.',
  Demo: RevealDemo,
  fullBleed: true,
  stageHeight: STAGE,
  defaults: { effect: 'up', distance: 32, duration: 800, stagger: 90, once: true, threshold: 0.2 },
  controls: [
    { key: 'effect', label: 'Effect', type: 'select', options: ['fade', 'up', 'down', 'left', 'right', 'zoom', 'blur', 'flip', 'clip'] },
    { key: 'distance', label: 'Distance', type: 'range', min: 0, max: 120, step: 1, unit: 'px' },
    { key: 'duration', label: 'Duration', type: 'range', min: 200, max: 2000, step: 50, unit: 'ms' },
    { key: 'stagger', label: 'Stagger (grid)', type: 'range', min: 0, max: 300, step: 10, unit: 'ms' },
    { key: 'once', label: 'Only once', type: 'toggle' },
    { key: 'threshold', label: 'Visible before it starts', type: 'range', min: 0, max: 1, step: 0.05 },
  ],
  code: (p) =>
    imp('Reveal') +
    jsx('Reveal', { effect: p.effect, distance: p.distance, duration: p.duration, once: p.once ? undefined : { raw: 'false' }, threshold: p.threshold }, '<h2>Find the one for you.</h2>', { effect: 'up', distance: 32, duration: 800, threshold: 0.2 }) +
    '\n\n// A grid whose cards arrive one after another\n' +
    jsx('Reveal', { effect: p.effect, stagger: p.stagger || 90, className: 'grid grid-cols-3 gap-4' }, '{products.map((p) => <ProductCard key={p.id} {...p} />)}', { effect: 'up' }),
  props: [
    ['effect', "'fade' | 'up' | 'down' | 'left' | 'right' | 'zoom' | 'blur' | 'flip' | 'clip'", "'up'", 'How it arrives. Directions are where it moves to; clip wipes it in from the bottom.'],
    ['distance', 'number', '32', 'px travelled.'],
    ['duration / delay', 'number', '800 / 0', 'ms.'],
    ['stagger', 'number', '0', 'ms between direct children. Each child animates on its own (they must accept style).'],
    ['easing', 'string', 'ease-out (expo)', 'CSS timing function.'],
    ['once', 'boolean', 'true', 'Stay shown. false hides it again when it scrolls away, so it replays.'],
    ['threshold / rootMargin', 'number / string', "0.2 / '0px 0px -8% 0px'", 'How much must be visible before it starts.'],
    ['show', 'boolean', '-', 'Control it yourself (e.g. after data loads) instead of scrolling.'],
    ['onReveal', '(shown) => void', '-', 'Called when it shows (and hides, with once=false).'],
    ['as', 'ElementType', "'div'", 'Element to render.'],
    SCROLL_CONTAINER_ROW,
  ],
};

export const TEXT_REVEAL_ENTRY = {
  slug: 'text-reveal',
  name: 'Text Reveal',
  tagline: 'A paragraph that lights up word by word as you scroll through it, the way product pages tell their story. It follows the scrollbar both ways and writes one CSS variable per frame, so nothing re-renders.',
  Demo: TextRevealDemo,
  fullBleed: true,
  stageHeight: STAGE,
  defaults: { effect: 'opacity', dimOpacity: 0.18, softness: 3, start: 0.85, end: 0.4, text: '' },
  controls: [
    { key: 'effect', label: 'Effect', type: 'select', options: ['opacity', 'blur', 'rise'] },
    { key: 'dimOpacity', label: 'Unread opacity', type: 'range', min: 0, max: 0.6, step: 0.01 },
    { key: 'softness', label: 'Words fading at once', type: 'range', min: 1, max: 12, step: 1 },
    { key: 'start', label: 'Starts at (of view)', type: 'range', min: 0.3, max: 1, step: 0.05 },
    { key: 'end', label: 'Ends at (of view)', type: 'range', min: 0, max: 0.8, step: 0.05 },
    { key: 'text', label: 'Text', type: 'text' },
  ],
  code: (p) =>
    imp('TextReveal') +
    jsx(
      'TextReveal',
      { effect: p.effect, dimOpacity: p.dimOpacity, softness: p.softness, start: p.start, end: p.end, className: 'text-4xl font-semibold' },
      p.text || 'We started with a simple idea: the screen should feel like glass…',
      { effect: 'opacity', dimOpacity: 0.18, softness: 3, start: 0.85, end: 0.4 },
    ),
  props: [
    ['children', 'string', '-', 'The text.'],
    ['effect', "'opacity' | 'blur' | 'rise'", "'opacity'", 'How words you have not reached yet look.'],
    ['dimOpacity', 'number', '0.18', 'Opacity of unread words.'],
    ['softness', 'number', '3', 'How many words are fading in at once.'],
    ['start / end', 'number', '0.85 / 0.4', 'Starts when the top of the text reaches this far down the view; done when its bottom reaches end (0 top … 1 bottom).'],
    ['as', 'ElementType', "'p'", 'Element to render.'],
    ['classNames', 'object', '-', 'word.'],
    SCROLL_CONTAINER_ROW,
  ],
};

export const PARALLAX_ENTRY = {
  slug: 'parallax',
  name: 'Parallax',
  tagline: 'Layers that move at different speeds as you scroll, for depth: a photo that lags behind, a glass card that runs ahead. Can also scale, turn and fade towards the edges of the view. Off with Reduce Motion.',
  Demo: ParallaxDemo,
  fullBleed: true,
  stageHeight: STAGE,
  defaults: { distance: 140, axis: 'y', scale: 0, rotate: 0, fade: false },
  controls: [
    { key: 'distance', label: 'Distance', type: 'range', min: -300, max: 300, step: 5, unit: 'px' },
    { key: 'axis', label: 'Axis', type: 'select', options: ['y', 'x'] },
    { key: 'scale', label: 'Scale at centre', type: 'range', min: 0, max: 0.5, step: 0.01 },
    { key: 'rotate', label: 'Rotate', type: 'range', min: -30, max: 30, step: 1, unit: '°' },
    { key: 'fade', label: 'Fade at the edges', type: 'toggle' },
  ],
  code: (p) =>
    imp('Parallax') +
    '// The photo lags behind the scroll…\n' +
    jsx('Parallax', { distance: -p.distance, axis: p.axis, className: 'absolute inset-x-0 -inset-y-[18%]' }, '<img src="/hero.jpg" alt="" />', { distance: 120, axis: 'y' }) +
    '\n\n// …while the card runs ahead of it\n' +
    jsx('Parallax', { distance: p.distance, axis: p.axis, scale: p.scale, rotate: p.rotate, fade: p.fade }, '<Card />', { distance: 120, axis: 'y', scale: 0, rotate: 0 }),
  props: [
    ['distance', 'number', '120', 'px travelled while it crosses the view. Positive runs ahead of the scroll (closer); negative lags behind (further away).'],
    ['axis', "'y' | 'x'", "'y'", 'Direction of travel.'],
    ['scale', 'number', '0', 'Extra scale at the centre of the view (0.2 → 1.2×).'],
    ['rotate', 'number', '0', 'Degrees turned while crossing the view.'],
    ['fade', 'boolean', 'false', 'Fade out towards the top and bottom of the view.'],
    ['disabled', 'boolean', 'false', 'Stop moving.'],
    ['as', 'ElementType', "'div'", 'The outer element, which stays put and is measured.'],
    ['classNames', 'object', '-', 'inner: the element that moves.'],
    SCROLL_CONTAINER_ROW,
  ],
};

export const SCROLL_SHOWCASE_ENTRY = {
  slug: 'scroll-showcase',
  name: 'Scroll Showcase',
  tagline: 'The product-page feature tour: steps of text scroll by on one side while a pinned media panel on the other changes to match. Glass dots on the panel show where you are and jump between steps. In narrow spaces the media pins to the top instead.',
  Demo: ScrollShowcaseDemo,
  fullBleed: true,
  stageHeight: STAGE,
  defaults: glassValues({ transition: 'zoom', mediaPosition: 'right', mediaHeight: 0.72, mediaRadius: 28, stepHeight: 0.75, inactiveOpacity: 0.3, dots: true, duration: 700, thickness: 12, refraction: 45, material: undefined }),
  controls: [
    { key: 'transition', label: 'Media transition', type: 'select', options: ['fade', 'slide', 'zoom', 'blur', 'wipe'] },
    { key: 'mediaPosition', label: 'Media side', type: 'select', options: ['right', 'left'] },
    { key: 'mediaHeight', label: 'Media height (of view)', type: 'range', min: 0.4, max: 0.95, step: 0.01 },
    { key: 'mediaRadius', label: 'Media radius', type: 'range', min: 0, max: 48, step: 1, unit: 'px' },
    { key: 'stepHeight', label: 'Step height (of view)', type: 'range', min: 0.4, max: 1.2, step: 0.05 },
    { key: 'inactiveOpacity', label: 'Other steps opacity', type: 'range', min: 0, max: 1, step: 0.05 },
    { key: 'duration', label: 'Transition', type: 'range', min: 150, max: 1500, step: 50, unit: 'ms' },
    { key: 'dots', label: 'Glass dots', type: 'toggle' },
    ...glassControls('material'),
  ],
  code: (p) =>
    imp('ScrollShowcase') +
    "const steps = [\n  { eyebrow: 'Optics', title: 'A lens that sees in the dark.', text: '…', media: '/night.jpg' },\n  { eyebrow: 'Colour', title: 'Colour that pops.', text: '…', media: '/berries.jpg' },\n];\n\n" +
    jsx(
      'ScrollShowcase',
      {
        steps: { raw: 'steps' },
        transition: p.transition,
        mediaPosition: p.mediaPosition,
        mediaHeight: p.mediaHeight,
        mediaRadius: p.mediaRadius,
        stepHeight: p.stepHeight,
        inactiveOpacity: p.inactiveOpacity,
        duration: p.duration,
        dots: p.dots ? undefined : { raw: 'false' },
        ...pickGlass(p),
      },
      null,
      { transition: 'fade', mediaPosition: 'right', mediaHeight: 0.72, mediaRadius: 28, stepHeight: 0.75, inactiveOpacity: 0.3, duration: 700 },
    ),
  props: [
    ['steps', '{ id?, eyebrow?, title, text?, media, alt? }[]', '[]', 'media is an image URL, or any node (video, a 3D canvas, a screenshot of your app).'],
    ['renderStep / renderMedia', '(step, index, { active }) => ReactNode', '-', 'Replace the default step text or media.'],
    ['transition', "'fade' | 'slide' | 'zoom' | 'blur' | 'wipe'", "'fade'", 'How the media changes between steps.'],
    ['mediaPosition', "'right' | 'left'", "'right'", 'Side of the pinned media.'],
    ['mediaHeight / stepHeight', 'number', '0.72 / 0.75', 'Share of the view: the media panel height, and each step’s minimum height.'],
    ['mediaRadius', 'number | string', '28', 'Corner radius of the media panel.'],
    ['inactiveOpacity', 'number', '0.3', 'Opacity of the steps you are not reading.'],
    ['dots', 'boolean', 'true', 'Glass page dots on the media; press one to scroll to that step.'],
    ['duration', 'number', '700', 'ms media transition.'],
    ['stackBelow', 'number', '760', 'px width under which it stacks (media pinned on top).'],
    ['onStepChange', '(index) => void', '-', 'Called when the current step changes.'],
    ['classNames', 'object', '-', 'text, step, activeStep, eyebrow, title, body, media, mediaLayer, dots.'],
    SCROLL_CONTAINER_ROW,
    ...GLASS_PROPS.map((r) => (r[0] === 'variant' ? [r[0], r[1], r[2], 'Glass settings apply to the page dots.'] : r)),
  ],
};

export const SCROLL_ZOOM_ENTRY = {
  slug: 'scroll-zoom',
  name: 'Scroll Zoom',
  tagline: 'The launch hero: the section pins while you scroll, and a framed photo or video grows from a rounded card to fill the whole view. The headline fades away as it grows; your call to action fades in at the end.',
  Demo: ScrollZoomDemo,
  fullBleed: true,
  stageHeight: STAGE,
  defaults: { photo: 'jellyfish', length: 2.6, startScale: 0.5, startRadius: 36, zoom: 0.18, dim: 0.35 },
  controls: [
    { key: 'photo', label: 'Photo', type: 'select', options: ['jellyfish', 'fjord', 'concert', 'berries', 'clouds'] },
    { key: 'length', label: 'Length (views)', type: 'range', min: 1.5, max: 5, step: 0.1 },
    { key: 'startScale', label: 'Start size', type: 'range', min: 0.2, max: 0.95, step: 0.01 },
    { key: 'startRadius', label: 'Start radius', type: 'range', min: 0, max: 80, step: 1, unit: 'px' },
    { key: 'zoom', label: 'Image zoom', type: 'range', min: 0, max: 0.6, step: 0.01 },
    { key: 'dim', label: 'Dim at the end', type: 'range', min: 0, max: 0.8, step: 0.01 },
  ],
  code: (p) =>
    imp('ScrollZoom', 'GlassButton') +
    jsx(
      'ScrollZoom',
      { media: '/hero.jpg', intro: { raw: '<h2>Deeper than ever.</h2>' }, length: p.length, startScale: p.startScale, startRadius: p.startRadius, zoom: p.zoom, dim: p.dim },
      '<h2>Midnight Tide</h2>\n  <GlassButton size="lg" prominent>Pre-order</GlassButton>',
      { length: 2.6, startScale: 0.5, startRadius: 36, zoom: 0.18, dim: 0.35 },
    ),
  props: [
    ['media', 'string | ReactNode', '-', 'Image URL, or any node (a <video autoPlay muted loop>, a canvas).'],
    ['alt', 'string', "''", 'Alt text for an image URL.'],
    ['intro', 'ReactNode', '-', 'Shown at the start, fades out and up as the media grows.'],
    ['children', 'ReactNode', '-', 'Overlay content that fades in once the media fills the view.'],
    ['length', 'number', '2.6', 'Section length in view heights. More = slower growth.'],
    ['startScale / startRadius', 'number', '0.5 / 36', 'Size (share of the view) and corner radius (px) of the card at the start.'],
    ['zoom', 'number', '0.18', 'The image starts this much larger and settles as the frame grows.'],
    ['dim', 'number', '0.35', 'Darkening behind the overlay content at the end, 0–1.'],
    ['classNames', 'object', '-', 'sticky, frame, media, intro, overlay.'],
    SCROLL_CONTAINER_ROW,
  ],
};

export const HORIZONTAL_SCROLL_ENTRY = {
  slug: 'horizontal-scroll',
  name: 'Horizontal Scroll',
  tagline: 'A pinned shelf: the section holds still while scrolling down slides a row of product cards sideways, then the page carries on. The section is exactly as tall as the row needs. A swipeable row with Reduce Motion.',
  Demo: HorizontalScrollDemo,
  fullBleed: true,
  stageHeight: STAGE,
  defaults: { gap: 20, padding: 24, progress: true, cardWidth: 280 },
  controls: [
    { key: 'cardWidth', label: 'Card width (demo)', type: 'range', min: 180, max: 480, step: 10, unit: 'px' },
    { key: 'gap', label: 'Gap', type: 'range', min: 0, max: 64, step: 1, unit: 'px' },
    { key: 'padding', label: 'Edge padding', type: 'range', min: 0, max: 120, step: 1, unit: 'px' },
    { key: 'progress', label: 'Progress line', type: 'toggle' },
  ],
  code: (p) =>
    imp('HorizontalScroll', 'MediaCard') +
    jsx(
      'HorizontalScroll',
      { header: { raw: '<h2>Explore the lineup.</h2>' }, gap: p.gap, padding: p.padding, progress: p.progress ? undefined : { raw: 'false' } },
      `{products.map((p) => (\n    <MediaCard key={p.id} media={p.image} title={p.name} description={p.line} style={{ width: ${p.cardWidth} }} />\n  ))}`,
      { gap: 24, padding: 24 },
    ),
  props: [
    ['children', 'ReactNode', '-', 'The cards, one child each.'],
    ['header', 'ReactNode', '-', 'Shown above the row, pinned with it.'],
    ['gap / padding', 'number', '24 / 24', 'px between cards, and before the first / after the last.'],
    ['progress', 'boolean', 'true', 'A thin line under the row showing how far along you are.'],
    ['classNames', 'object', '-', 'sticky, header, track, item, progress.'],
    SCROLL_CONTAINER_ROW,
  ],
};

export const SCROLL_PROGRESS_ENTRY = {
  slug: 'glass-scroll-progress',
  name: 'Glass Scroll Progress',
  tagline: 'How far you’ve read: a glowing bar along the edge of the window, a glass ring that doubles as a back-to-top button, or a glass pill with the title and percentage. Follows the page, a scrolling box, or one article.',
  Demo: ScrollProgressDemo,
  fullBleed: true,
  stageHeight: STAGE,
  defaults: glassValues({ appearance: 'pill', placement: 'bottom-center', showAfter: 0, backToTop: true, label: 'How we made glass feel real', size: 52, barHeight: 3, color: '', thickness: 12, refraction: 45 }),
  onChange: (key, value, values) => {
    if (key !== 'appearance') return { ...values, [key]: value };
    const placement = value === 'bar' ? 'top-center' : value === 'ring' ? 'bottom-right' : 'bottom-center';
    return { ...values, appearance: value, placement, showAfter: value === 'ring' ? 0.1 : 0 };
  },
  controls: [
    { key: 'appearance', label: 'Appearance', type: 'select', options: ['bar', 'ring', 'pill'] },
    { key: 'placement', label: 'Placement', type: 'select', options: ['top-left', 'top-center', 'top-right', 'bottom-left', 'bottom-center', 'bottom-right'] },
    { key: 'showAfter', label: 'Show after', type: 'range', min: 0, max: 0.5, step: 0.01 },
    { key: 'backToTop', label: 'Back to top on press', type: 'toggle' },
    { key: 'label', label: 'Pill label', type: 'text' },
    { key: 'size', label: 'Ring size', type: 'range', min: 32, max: 80, step: 1, unit: 'px' },
    { key: 'barHeight', label: 'Bar height', type: 'range', min: 1, max: 8, step: 1, unit: 'px' },
    { key: 'color', label: 'Fill colour', type: 'color' },
    ...glassControls(),
  ],
  code: (p) => {
    const bar = p.appearance === 'bar';
    return (
      imp('GlassScrollProgress') +
      jsx(
        'GlassScrollProgress',
        {
          appearance: p.appearance,
          placement: bar ? (p.placement.startsWith('bottom') ? 'bottom' : undefined) : p.placement === (p.appearance === 'ring' ? 'bottom-right' : 'bottom-center') ? undefined : p.placement,
          showAfter: bar ? undefined : p.showAfter,
          backToTop: bar || p.backToTop ? undefined : { raw: 'false' },
          label: p.appearance === 'pill' ? p.label || undefined : undefined,
          size: p.appearance === 'ring' ? p.size : undefined,
          barHeight: bar ? p.barHeight : undefined,
          color: p.color || undefined,
          ...(bar ? {} : pickGlass(p)),
        },
        null,
        { appearance: 'bar', showAfter: 0, size: 48, barHeight: 3 },
      )
    );
  },
  props: [
    ['appearance', "'bar' | 'ring' | 'pill'", "'bar'", 'A thin glowing bar, a glass ring, or a glass pill with a label and the percentage.'],
    ['placement', "'top' | 'bottom' | corners | 'top-center' | 'bottom-center'", 'top / bottom-right / bottom-center', 'Bar: top or bottom edge. Ring and pill: where they float.'],
    ['fixed', 'boolean', 'true', 'Pin to the window. false renders it in place for you to position.'],
    ['target', 'Ref', '-', 'Follow one element (an article’s read-through) instead of the whole scroll area.'],
    ['showAfter', 'number', '0', 'Keep the ring or pill hidden until this progress (0–1).'],
    ['backToTop', 'boolean', 'true', 'Pressing the ring or pill scrolls smoothly back to the top.'],
    ['label', 'ReactNode', '-', 'Text in the pill before the percentage.'],
    ['size / barHeight', 'number', '48 / 3', 'Ring size and bar thickness, px.'],
    ['color', 'string', 'accent', 'Fill colour.'],
    ['onProgress', '(progress) => void', '-', 'Called with 0–1 as it changes.'],
    ['labels', 'object', 'English', 'backToTop, progress.'],
    ['classNames', 'object', '-', 'bar, fill, ring, pill, value.'],
    SCROLL_CONTAINER_ROW,
    ...GLASS_PROPS.map((r) => (r[0] === 'variant' ? [r[0], r[1], r[2], 'Glass settings apply to the ring and pill.'] : r)),
  ],
};

export const MARQUEE_ENTRY = {
  slug: 'marquee',
  name: 'Marquee',
  tagline: 'An endless, seamless row of logos, quotes or product cards drifting past — or a column, upwards or down. Repeats the content as often as it takes to fill the space, fades at the edges, pauses on hover and focus.',
  Demo: MarqueeDemo,
  stageHeight: 'h-[520px]',
  defaults: { rows: 'both', speed: 40, direction: 'left', gap: 16, pauseOnHover: true, fade: true, paused: false },
  controls: [
    {
      key: 'rows',
      label: 'Rows',
      type: 'select',
      options: [
        { value: 'both', label: 'Logos + quotes (opposite ways)' },
        { value: 'logos', label: 'Glass logo pills' },
        { value: 'quotes', label: 'Quotes' },
      ],
    },
    { key: 'speed', label: 'Speed', type: 'range', min: 5, max: 200, step: 5, unit: 'px/s' },
    { key: 'direction', label: 'Direction', type: 'select', options: ['left', 'right', 'up', 'down'] },
    { key: 'gap', label: 'Gap', type: 'range', min: 0, max: 64, step: 1, unit: 'px' },
    { key: 'pauseOnHover', label: 'Pause on hover', type: 'toggle' },
    { key: 'fade', label: 'Fade at the edges', type: 'toggle' },
    { key: 'paused', label: 'Paused', type: 'toggle' },
  ],
  code: (p) =>
    imp('Marquee', 'GlassSurface') +
    jsx(
      'Marquee',
      { speed: p.speed, direction: p.direction, gap: p.gap, pauseOnHover: p.pauseOnHover ? undefined : { raw: 'false' }, fade: p.fade ? undefined : { raw: 'false' }, paused: p.paused || undefined },
      '{logos.map((name) => (\n    <GlassSurface key={name} radius={999} className="px-5 py-2.5">{name}</GlassSurface>\n  ))}',
      { speed: 40, direction: 'left', gap: 24 },
    ),
  props: [
    ['children', 'ReactNode', '-', 'The items.'],
    ['speed', 'number', '40', 'px per second, whatever the length of the content.'],
    ['direction', "'left' | 'right' | 'up' | 'down'", "'left'", 'up / down make a column (give it a height).'],
    ['gap', 'number', '24', 'px between items, including across the seam.'],
    ['pauseOnHover', 'boolean', 'true', 'Hold while the pointer is over it, or focus is inside it.'],
    ['paused', 'boolean', 'false', 'Hold it.'],
    ['fade / fadeSize', 'boolean / number', 'true / 72', 'Fade the items out at the edges, px.'],
    ['classNames', 'object', '-', 'track, group, item.'],
  ],
};

export const SCROLL_STACK_ENTRY = {
  slug: 'scroll-stack',
  name: 'Scroll Stack',
  tagline: 'Cards that pin as they reach the top and pile into a deck: each new card slides up over the last, which shrinks back and dims, so the stack gains depth as you scroll. For features, steps or pricing tiers.',
  Demo: ScrollStackDemo,
  fullBleed: true,
  stageHeight: STAGE,
  defaults: { stickyTop: 0.1, stackGap: 18, spacing: 0.35, scaleStep: 0.05, dim: 0.18, rotate: 0 },
  controls: [
    { key: 'stickyTop', label: 'Pins at (of view)', type: 'range', min: 0, max: 0.4, step: 0.01 },
    { key: 'stackGap', label: 'Offset per card', type: 'range', min: 0, max: 48, step: 1, unit: 'px' },
    { key: 'spacing', label: 'Scroll between cards', type: 'range', min: 0.1, max: 1, step: 0.05 },
    { key: 'scaleStep', label: 'Shrink per card', type: 'range', min: 0, max: 0.15, step: 0.005 },
    { key: 'dim', label: 'Dim per card', type: 'range', min: 0, max: 0.5, step: 0.01 },
    { key: 'rotate', label: 'Tip back', type: 'range', min: 0, max: 20, step: 1, unit: '°' },
  ],
  code: (p) =>
    imp('ScrollStack') +
    jsx('ScrollStack', { stickyTop: p.stickyTop, stackGap: p.stackGap, spacing: p.spacing, scaleStep: p.scaleStep, dim: p.dim, rotate: p.rotate }, '{steps.map((s) => <StepCard key={s.id} {...s} />)}', {
      stickyTop: 0.12,
      stackGap: 16,
      spacing: 0.35,
      scaleStep: 0.05,
      dim: 0.18,
      rotate: 0,
    }),
  props: [
    ['children', 'ReactNode', '-', 'The cards, one child each.'],
    ['stickyTop', 'number', '0.12', 'Where the first card pins, share of the view from the top.'],
    ['stackGap', 'number', '16', 'px each later card sits below the one before.'],
    ['spacing', 'number', '0.35', 'Scroll distance between cards, share of the view.'],
    ['scaleStep / dim', 'number', '0.05 / 0.18', 'How much a card shrinks and darkens for each card on top of it.'],
    ['rotate', 'number', '0', 'Degrees each covered card tips back.'],
    ['classNames', 'object', '-', 'item, card.'],
    SCROLL_CONTAINER_ROW,
  ],
};

export const SCROLL_MASK_ENTRY = {
  slug: 'scroll-mask',
  name: 'Scroll Mask',
  tagline: 'A pinned reveal: a photo or video is seen first through giant letters, a circle or a diamond, and as you scroll the shape grows until the picture fills the view — then your headline fades in over it.',
  Demo: ScrollMaskDemo,
  fullBleed: true,
  stageHeight: STAGE,
  defaults: { shape: 'text', text: 'DEEP', photo: 'jellyfish', length: 2.8 },
  controls: [
    { key: 'shape', label: 'Shape', type: 'select', options: ['text', 'circle', 'diamond'] },
    { key: 'text', label: 'Text (shape text)', type: 'text' },
    { key: 'photo', label: 'Photo', type: 'select', options: ['jellyfish', 'fjord', 'concert', 'berries', 'clouds'] },
    { key: 'length', label: 'Length (views)', type: 'range', min: 1.5, max: 5, step: 0.1 },
  ],
  code: (p) =>
    imp('ScrollMask', 'GlassButton') +
    jsx('ScrollMask', { media: '/deep-sea.jpg', shape: p.shape, text: p.shape === 'text' ? p.text : undefined, length: p.length }, '<h2>Into the deep.</h2>\n  <GlassButton prominent>Explore</GlassButton>', { shape: 'text', text: 'GLASS', length: 2.8 }),
  props: [
    ['media', 'string | ReactNode', '-', 'Image URL, or any node (a muted looping video works well).'],
    ['shape', "'text' | 'circle' | 'diamond'", "'text'", 'What you first see the media through.'],
    ['text', 'string', "'GLASS'", 'The letters for shape text. Short words in heavy type work best.'],
    ['color', 'string', "'#000'", 'Colour around the shape — match your page.'],
    ['origin', 'string', "'50% 50%'", 'Point the letters zoom into (aim it at a thick letter stroke).'],
    ['length', 'number', '2.8', 'Section length in view heights.'],
    ['children', 'ReactNode', '-', 'Fades in over the media at the end.'],
    ['classNames', 'object', '-', 'sticky, media, text, overlay.'],
    SCROLL_CONTAINER_ROW,
  ],
};

export const SCROLL_TILT_ENTRY = {
  slug: 'scroll-tilt',
  name: 'Scroll Tilt',
  tagline: 'Show off your app: the screenshot arrives tipped back in 3D like a tablet on a desk, and stands up flat and full-size as it reaches the middle of the view. In a device bezel, a liquid-glass frame, or bare.',
  Demo: ScrollTiltDemo,
  fullBleed: true,
  stageHeight: STAGE,
  defaults: { frame: 'device', rotate: 28, startScale: 0.9 },
  controls: [
    { key: 'frame', label: 'Frame', type: 'select', options: ['device', 'glass', 'none'] },
    { key: 'rotate', label: 'Tipped back', type: 'range', min: 0, max: 60, step: 1, unit: '°' },
    { key: 'startScale', label: 'Start size', type: 'range', min: 0.5, max: 1, step: 0.01 },
  ],
  code: (p) =>
    imp('ScrollTilt') +
    jsx('ScrollTilt', { header: { raw: '<h2>Your library, beautifully.</h2>' }, frame: p.frame, rotate: p.rotate, startScale: p.startScale }, '<img src="/app.png" alt="The app" />', { frame: 'device', rotate: 28, startScale: 0.9 }),
  props: [
    ['children', 'ReactNode', '-', 'The screen: a screenshot, a video, or live UI.'],
    ['header', 'ReactNode', '-', 'Heading above, rising a little slower.'],
    ['frame', "'device' | 'glass' | 'none'", "'device'", 'Dark bezel, liquid-glass frame, or nothing.'],
    ['rotate / startScale', 'number', '28 / 0.9', 'How far it is tipped back and how small it starts.'],
    ['aspectRatio / screenRadius', 'number', '1.6 / 18', 'Shape of the screen.'],
    ['classNames', 'object', '-', 'header, frame, screen.'],
    SCROLL_CONTAINER_ROW,
  ],
};

export const SCROLL_TIMELINE_ENTRY = {
  slug: 'scroll-timeline',
  name: 'Scroll Timeline',
  tagline: 'A timeline with a beam of light that fills down the line as you read. Each dot lights up and its entry slides in as the beam reaches it. For changelogs, roadmaps, company history and order tracking.',
  Demo: ScrollTimelineDemo,
  fullBleed: true,
  stageHeight: STAGE,
  defaults: { layout: 'left', palette: 'orb', readLine: 0.55 },
  controls: [
    { key: 'layout', label: 'Layout', type: 'select', options: ['left', 'alternate'] },
    PALETTE_CONTROL,
    { key: 'readLine', label: 'Beam tip (of view)', type: 'range', min: 0.2, max: 0.9, step: 0.01 },
  ],
  code: (p) =>
    imp('ScrollTimeline') +
    "const items = [\n  { date: 'Oct 2026', title: 'The first lens', content: '…' },\n  { date: 'Nov 2026', title: 'Fifty components', content: '…' },\n];\n\n" +
    jsx('ScrollTimeline', { items: { raw: 'items' }, layout: p.layout, palette: paletteCode(p.palette), readLine: p.readLine }, null, { layout: 'left', readLine: 0.55 }),
  props: [
    ['items', '{ id?, date?, title, content? }[]', '[]', 'The entries.'],
    ['renderItem', '(item, index) => ReactNode', '-', 'Replace the default entry.'],
    ['layout', "'left' | 'alternate'", "'left'", 'Line on the left, or down the middle with entries on both sides.'],
    ['palette', 'string[]', 'blue → purple → pink', 'Colours of the beam, top to bottom; each dot takes its colour from here.'],
    ['readLine', 'number', '0.55', 'Where the beam’s tip sits, share of the view from the top.'],
    ['classNames', 'object', '-', 'line, beam, item, dot, date, title, content.'],
    SCROLL_CONTAINER_ROW,
  ],
};

export const PARALLAX_COLUMNS_ENTRY = {
  slug: 'parallax-columns',
  name: 'Parallax Columns',
  tagline: 'A wall of photos in columns that slide past each other as you scroll — odd columns up, even columns down. A lively gallery, or a hero backdrop with a glass card on top.',
  Demo: ParallaxColumnsDemo,
  fullBleed: true,
  stageHeight: STAGE,
  defaults: { columns: 3, distance: 260, height: 560, gap: 14, itemRadius: 18, fade: true },
  controls: [
    { key: 'columns', label: 'Columns', type: 'range', min: 2, max: 6, step: 1 },
    { key: 'distance', label: 'Travel', type: 'range', min: 0, max: 800, step: 10, unit: 'px' },
    { key: 'height', label: 'Height', type: 'range', min: 300, max: 900, step: 10, unit: 'px' },
    { key: 'gap', label: 'Gap', type: 'range', min: 0, max: 40, step: 1, unit: 'px' },
    { key: 'itemRadius', label: 'Radius', type: 'range', min: 0, max: 40, step: 1, unit: 'px' },
    { key: 'fade', label: 'Fade the edges', type: 'toggle' },
  ],
  code: (p) =>
    imp('ParallaxColumns') +
    jsx('ParallaxColumns', { items: { raw: 'photos' }, columns: p.columns, distance: p.distance, height: p.height, gap: p.gap, itemRadius: p.itemRadius, fade: p.fade ? undefined : { raw: 'false' } }, null, {
      columns: 3,
      distance: 260,
      height: 640,
      gap: 14,
      itemRadius: 18,
    }),
  props: [
    ['items', 'any[]', '[]', 'Image URLs, or anything with renderItem. Repeated to fill the columns.'],
    ['renderItem', '(item, index) => ReactNode', '-', 'Custom tile.'],
    ['columns / distance', 'number', '3 / 260', 'Number of columns, and px each travels while the wall crosses the view.'],
    ['height / gap / itemRadius', 'number', '640 / 14 / 18', 'px.'],
    ['fade', 'boolean', 'true', 'Fade the top and bottom edges.'],
    ['classNames', 'object', '-', 'column, item.'],
    SCROLL_CONTAINER_ROW,
  ],
};
