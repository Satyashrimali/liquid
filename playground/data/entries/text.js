import { GradientTextDemo } from '../../demos/GradientTextDemo';
import { RotatingTextDemo } from '../../demos/RotatingTextDemo';
import { ScrambleTextDemo } from '../../demos/ScrambleTextDemo';
import { ScrollVelocityDemo } from '../../demos/ScrollVelocityDemo';
import { SplitTextDemo } from '../../demos/SplitTextDemo';
import { imp, jsx } from '../../lib/codegen';
import { GLASS_PROPS, glassControls, glassValues, pickGlass } from '../glass';
import { PALETTE_CONTROL, paletteCode } from '../palettes';

/* Text effects: headlines that arrive, decrypt, rotate, shine and race. */

export const SPLIT_TEXT_ENTRY = {
  slug: 'split-text',
  name: 'Split Text',
  tagline: 'A headline that arrives letter by letter or word by word: rising, sliding up out of a mask, sharpening from a blur, flipping up, popping, dropping in or swinging open. Plays when it scrolls into view, on mount or on hover; screen readers get the plain text.',
  Demo: SplitTextDemo,
  defaults: { text: 'Glass that feels alive.', by: 'chars', effect: 'mask', stagger: 28, duration: 800, trigger: 'view' },
  controls: [
    { key: 'text', label: 'Text', type: 'text' },
    { key: 'by', label: 'Split by', type: 'select', options: ['chars', 'words'] },
    { key: 'effect', label: 'Effect', type: 'select', options: ['rise', 'mask', 'blur', 'flip', 'scale', 'drop', 'swing'] },
    { key: 'stagger', label: 'Stagger', type: 'range', min: 0, max: 150, step: 2, unit: 'ms' },
    { key: 'duration', label: 'Duration', type: 'range', min: 200, max: 2000, step: 50, unit: 'ms' },
    { key: 'trigger', label: 'Plays', type: 'select', options: ['view', 'mount', 'hover'] },
  ],
  code: (p) =>
    imp('SplitText') +
    jsx('SplitText', { as: 'h1', by: p.by, effect: p.effect, stagger: p.stagger, duration: p.duration, trigger: p.trigger }, p.text, { as: 'span', by: 'chars', effect: 'rise', stagger: 30, duration: 700, trigger: 'view' }),
  props: [
    ['children', 'string', '-', 'The text.'],
    ['by', "'chars' | 'words'", "'chars'", 'Animate letters or whole words.'],
    ['effect', "'rise' | 'mask' | 'blur' | 'flip' | 'scale' | 'drop' | 'swing'", "'rise'", 'How each piece arrives. mask slides it up from behind an invisible edge.'],
    ['stagger / duration / delay', 'number', '30 / 700 / 0', 'ms between pieces, per piece, before the first.'],
    ['easing', 'string', 'per effect', 'CSS timing function. scale and drop overshoot a little.'],
    ['trigger', "'view' | 'mount' | 'hover'", "'view'", 'When it plays. hover plays on mount and again on each hover.'],
    ['once', 'boolean', 'true', 'With trigger view: play only the first time.'],
    ['show', 'boolean', '-', 'Control it yourself.'],
    ['onComplete', '() => void', '-', 'Called when the last piece has arrived.'],
    ['as', 'ElementType', "'span'", 'Element to render (h1, p…).'],
    ['classNames', 'object', '-', 'word, piece.'],
  ],
};

export const SCRAMBLE_TEXT_ENTRY = {
  slug: 'scramble-text',
  name: 'Scramble Text',
  tagline: 'Text that decrypts itself: every letter flickers through random glyphs and locks into place, from the start, the end, the middle or at random. Great for labels, codes and techy headlines.',
  Demo: ScrambleTextDemo,
  defaults: { text: 'Decrypting the future', duration: 1400, speed: 45, from: 'start', trigger: 'view' },
  controls: [
    { key: 'text', label: 'Text', type: 'text' },
    { key: 'duration', label: 'Duration', type: 'range', min: 300, max: 4000, step: 50, unit: 'ms' },
    { key: 'speed', label: 'Flicker every', type: 'range', min: 16, max: 150, step: 1, unit: 'ms' },
    { key: 'from', label: 'Settles from', type: 'select', options: ['start', 'end', 'center', 'random'] },
    { key: 'trigger', label: 'Plays', type: 'select', options: ['view', 'mount', 'hover'] },
  ],
  code: (p) =>
    imp('ScrambleText') +
    jsx('ScrambleText', { as: 'h2', duration: p.duration, speed: p.speed, from: p.from, trigger: p.trigger, classNames: { raw: "{ scrambled: 'text-sky-400' }" } }, p.text, { as: 'span', duration: 1200, speed: 45, from: 'start', trigger: 'view' }),
  props: [
    ['children', 'string', '-', 'The text.'],
    ['trigger', "'view' | 'mount' | 'hover'", "'view'", 'When it plays.'],
    ['duration / speed', 'number', '1200 / 45', 'ms until every letter has settled, and ms between glyph changes.'],
    ['from', "'start' | 'end' | 'center' | 'random'", "'start'", 'Where letters settle first.'],
    ['characters', 'string', 'letters, digits, symbols', 'Glyphs to flicker through.'],
    ['once', 'boolean', 'true', 'With trigger view: play only the first time.'],
    ['as', 'ElementType', "'span'", 'Element to render.'],
    ['classNames', 'object', '-', 'settled, scrambled (style letters still flickering, e.g. an accent colour).'],
  ],
};

export const ROTATING_TEXT_ENTRY = {
  slug: 'rotating-text',
  name: 'Rotating Text',
  tagline: 'One word in a sentence that keeps changing — “Build something fast / bold / yours”. The old word’s letters leave as the new one’s arrive, and the space resizes smoothly. Put the word on a liquid-glass pill.',
  Demo: RotatingTextDemo,
  defaults: glassValues({ words: 'fast, beautiful, liquid, yours', effect: 'slide', interval: 2400, stagger: 28, surface: true, thickness: 12, refraction: 50, material: undefined }),
  controls: [
    { key: 'words', label: 'Words (comma separated)', type: 'text' },
    { key: 'effect', label: 'Effect', type: 'select', options: ['slide', 'flip', 'blur'] },
    { key: 'interval', label: 'Each word stays', type: 'range', min: 1000, max: 6000, step: 100, unit: 'ms' },
    { key: 'stagger', label: 'Stagger', type: 'range', min: 0, max: 120, step: 2, unit: 'ms' },
    { key: 'surface', label: 'On a glass pill', type: 'toggle' },
    ...glassControls('material'),
  ],
  code: (p) =>
    imp('RotatingText') +
    `<h1>\n  Build something{' '}\n  ` +
    jsx(
      'RotatingText',
      { words: { raw: `[${p.words.split(',').map((w) => `'${w.trim()}'`).join(', ')}]` }, effect: p.effect, interval: p.interval, stagger: p.stagger, surface: p.surface, ...(p.surface ? pickGlass(p) : {}) },
      null,
      { effect: 'slide', interval: 2600, stagger: 28 },
    ).replace(/\n/g, '\n  ') +
    '\n</h1>',
  props: [
    ['words', 'string[]', '[]', 'The words to cycle through.'],
    ['interval', 'number', '2600', 'ms each word stays.'],
    ['effect', "'slide' | 'flip' | 'blur'", "'slide'", 'How letters leave and arrive.'],
    ['stagger / duration', 'number', '28 / 550', 'ms between letters, and per letter.'],
    ['surface', 'boolean', 'false', 'Sit the word on a glass pill that resizes with it.'],
    ['paused', 'boolean', 'false', 'Hold the current word.'],
    ['onChange', '(index) => void', '-', 'Called when the word changes.'],
    ['classNames', 'object', '-', 'word, letter.'],
    ...GLASS_PROPS.map((r) => (r[0] === 'variant' ? [r[0], r[1], r[2], 'Glass settings apply to the pill (surface).'] : r)),
  ],
};

export const GRADIENT_TEXT_ENTRY = {
  slug: 'gradient-text',
  name: 'Gradient Text',
  tagline: 'Letters filled with moving colour: a gradient flowing through them, or a bright sheen sweeping across your text colour.',
  Demo: GradientTextDemo,
  defaults: { text: 'Liquid glass', appearance: 'flow', palette: 'ether', duration: 6, angle: 90 },
  controls: [
    { key: 'text', label: 'Text', type: 'text' },
    { key: 'appearance', label: 'Appearance', type: 'select', options: ['flow', 'shine'] },
    PALETTE_CONTROL,
    { key: 'duration', label: 'Cycle', type: 'range', min: 1, max: 20, step: 0.5, unit: 's' },
    { key: 'angle', label: 'Angle', type: 'range', min: 0, max: 180, step: 1, unit: '°' },
  ],
  code: (p) =>
    imp('GradientText') +
    jsx(
      'GradientText',
      { as: 'h1', appearance: p.appearance, palette: p.appearance === 'flow' ? paletteCode(p.palette) : undefined, duration: p.duration, angle: p.angle },
      p.text,
      { as: 'span', appearance: 'flow', duration: 6, angle: 90 },
    ),
  props: [
    ['appearance', "'flow' | 'shine'", "'flow'", 'Flowing gradient, or a sheen over the text colour.'],
    ['palette', 'string[]', 'GRADIENT_TEXT_PALETTE', 'Colours of the flow.'],
    ['shineColor', 'string', "'#ffffff'", 'Colour of the sheen.'],
    ['duration / angle', 'number', '6 / 90', 'Seconds per cycle, and gradient direction in degrees.'],
    ['as', 'ElementType', "'span'", 'Element to render.'],
  ],
};

export const SCROLL_VELOCITY_ENTRY = {
  slug: 'scroll-velocity',
  name: 'Scroll Velocity',
  tagline: 'Lines of big type drifting sideways that race and lean as you scroll, and turn round when you scroll back up. Stack two going opposite ways for a loud section break.',
  Demo: ScrollVelocityDemo,
  fullBleed: true,
  stageHeight: 'h-[560px] sm:h-[600px]',
  defaults: { text: 'Liquid · Glass · Motion', speed: 50, velocity: 1, skew: 10, reverseOnScrollUp: true },
  controls: [
    { key: 'text', label: 'Words (· separated)', type: 'text' },
    { key: 'speed', label: 'Speed at rest', type: 'range', min: 0, max: 300, step: 5, unit: 'px/s' },
    { key: 'velocity', label: 'Scroll boost', type: 'range', min: 0, max: 4, step: 0.1 },
    { key: 'skew', label: 'Lean', type: 'range', min: 0, max: 30, step: 1, unit: '°' },
    { key: 'reverseOnScrollUp', label: 'Turn round on scroll up', type: 'toggle' },
  ],
  code: (p) =>
    imp('ScrollVelocity') +
    jsx('ScrollVelocity', { speed: p.speed, velocity: p.velocity, skew: p.skew, reverseOnScrollUp: p.reverseOnScrollUp ? undefined : { raw: 'false' } }, '<span className="text-8xl font-black">Liquid · Glass · Motion ·</span>', { speed: 50, velocity: 1, skew: 10 }) +
    '\n' +
    jsx('ScrollVelocity', { direction: 'right', speed: p.speed, velocity: p.velocity, skew: p.skew }, '<span className="text-8xl font-black">…</span>', { speed: 50, velocity: 1, skew: 10 }),
  props: [
    ['children', 'ReactNode', '-', 'What repeats.'],
    ['speed', 'number', '50', 'px per second at rest.'],
    ['velocity', 'number', '1', 'How much scrolling speeds it up.'],
    ['direction', "'left' | 'right'", "'left'", 'Direction at rest.'],
    ['skew', 'number', '10', 'Most it leans while you scroll fast, degrees.'],
    ['reverseOnScrollUp', 'boolean', 'true', 'Turn round when scrolling up.'],
    ['gap', 'number', '48', 'px between repeats.'],
    ['scrollContainer', 'Ref | Element', 'window', 'The scrolling element to follow.'],
    ['classNames', 'object', '-', 'track, item.'],
  ],
};
