import { AnimatedNumberDemo } from '../../demos/AnimatedNumberDemo';
import { SparklineDemo } from '../../demos/SparklineDemo';
import { imp, jsx } from '../../lib/codegen';
import { glassControls, glassValues } from '../glass';

const BASELINE = { type: 'line', height: 40, strokeWidth: 2, smooth: true, fillOpacity: 0.3, barGap: 0.3 };

const COLOR_CODE = {
  accent: 'var(--lg-accent)',
  positive: 'var(--lg-positive)',
  negative: 'var(--lg-negative)',
  white: '#ffffff',
  pink: '#ff7ab6',
};

export const SPARKLINE_ENTRY = {
  slug: 'sparkline',
  name: 'Sparkline',
  tagline: 'Tiny line, area or bar chart for trends inside cards and table cells. Stretches to its container. For full charts, drop any chart library into a Glass Card.',
  Demo: SparklineDemo,
  defaults: { width: 360, type: 'area', color: 'white', height: 64, strokeWidth: 2, smooth: true, fillOpacity: 0.3, barGap: 0.3, points: 24 },
  controls: [
    { key: 'width', label: 'Card width', type: 'range', min: 200, max: 600, step: 1, unit: 'px' },
    { key: 'type', label: 'Type', type: 'select', options: ['line', 'area', 'bar'] },
    { key: 'color', label: 'Colour', type: 'select', options: Object.keys(COLOR_CODE) },
    { key: 'height', label: 'Height', type: 'range', min: 16, max: 160, step: 1, unit: 'px' },
    { key: 'strokeWidth', label: 'Stroke width', type: 'range', min: 0.5, max: 5, step: 0.25, unit: 'px' },
    { key: 'smooth', label: 'Smooth', type: 'toggle' },
    { key: 'fillOpacity', label: 'Area fill', type: 'range', min: 0, max: 1, step: 0.05 },
    { key: 'barGap', label: 'Bar gap', type: 'range', min: 0, max: 0.9, step: 0.05 },
    { key: 'points', label: 'Data points', type: 'range', min: 2, max: 24, step: 1 },
  ],
  code: (p) =>
    imp('Sparkline') +
    jsx(
      'Sparkline',
      {
        data: { raw: '[42, 38, 51, 47, 60, 58, 71, 66]' },
        type: p.type,
        color: COLOR_CODE[p.color],
        height: p.height,
        strokeWidth: p.strokeWidth,
        smooth: p.smooth,
        fillOpacity: p.type === 'area' ? p.fillOpacity : undefined,
        barGap: p.type === 'bar' ? p.barGap : undefined,
      },
      null,
      BASELINE,
    ),
  props: [
    ['data', 'number[]', '-', 'Values, oldest first.'],
    ['type', "'line' | 'area' | 'bar'", "'line'", 'Chart style.'],
    ['color', 'string', "'currentColor'", 'Any CSS colour, including var(--lg-accent).'],
    ['height', 'number', '40', 'Height in px.'],
    ['width', 'number | string', "'100%'", 'Width; fills the container by default.'],
    ['strokeWidth', 'number', '2', 'Line thickness (stays crisp at any width).'],
    ['smooth', 'boolean', 'true', 'Curved line instead of straight segments.'],
    ['fillOpacity', 'number', '0.3', 'Strength of the area gradient.'],
    ['barGap', 'number', '0.3', 'Gap between bars as a share of each slot (0–0.9).'],
    ['min / max', 'number', 'data range', 'Fix the vertical scale, e.g. to compare several sparklines.'],
    ['aria-label', 'string', '-', 'Describe the trend for screen readers. Without it the chart is hidden from them.'],
  ],
};

export const ANIMATED_NUMBER_ENTRY = {
  slug: 'animated-number',
  name: 'Animated Number',
  tagline: 'A number that counts up to its value when it scrolls into view, and from the old value to the new one whenever it changes. Any number format, prefix or suffix. Screen readers hear only the final value.',
  Demo: AnimatedNumberDemo,
  defaults: glassValues({ value: 48250, from: 0, duration: 1200, easing: 'out', formatAs: 'plain', decimals: 0, prefix: '$', suffix: '', fontSize: 56, radius: 28 }),
  controls: [
    { key: 'value', label: 'Start value', type: 'range', min: 0, max: 100000, step: 50 },
    { key: 'from', label: 'Count from', type: 'range', min: 0, max: 50000, step: 50 },
    { key: 'duration', label: 'Duration', type: 'range', min: 200, max: 4000, step: 100, unit: 'ms' },
    { key: 'easing', label: 'Easing', type: 'select', options: ['out', 'inOut', 'linear'] },
    { key: 'formatAs', label: 'Format', type: 'select', options: ['plain', 'currency', 'compact', 'percent'] },
    { key: 'decimals', label: 'Decimals (plain)', type: 'range', min: 0, max: 3, step: 1 },
    { key: 'prefix', label: 'Prefix', type: 'text' },
    { key: 'suffix', label: 'Suffix', type: 'text' },
    { key: 'fontSize', label: 'Font size', type: 'range', min: 16, max: 96, step: 1, unit: 'px' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('AnimatedNumber') +
    jsx(
      'AnimatedNumber',
      {
        value: p.formatAs === 'percent' ? { raw: String(p.value / 100000) } : p.value,
        from: p.from || undefined,
        duration: p.duration === 1200 ? undefined : p.duration,
        easing: p.easing === 'out' ? undefined : p.easing,
        decimals: p.formatAs === 'plain' && p.decimals ? p.decimals : undefined,
        formatOptions:
          p.formatAs === 'currency'
            ? { raw: "{ style: 'currency', currency: 'USD' }" }
            : p.formatAs === 'compact'
              ? { raw: "{ notation: 'compact', maximumFractionDigits: 1 }" }
              : p.formatAs === 'percent'
                ? { raw: "{ style: 'percent', maximumFractionDigits: 1 }" }
                : undefined,
        prefix: p.prefix || undefined,
        suffix: p.suffix || undefined,
      },
      null,
      {},
    ),
  props: [
    ['value', 'number', '-', 'The number to show.'],
    ['from', 'number', '0', 'Where the first count starts.'],
    ['duration', 'number', '1200', 'ms per count.'],
    ['easing', "'out' | 'inOut' | 'linear' | (t) => number", "'out'", 'Speed curve of the count.'],
    ['decimals', 'number', 'as in value', 'Digits after the point while counting.'],
    ['format', '(n) => string', '-', 'Your own text for each frame, e.g. n => `${n.toFixed(1)}k`.'],
    ['formatOptions / locale', 'Intl.NumberFormatOptions / string', '-', 'Grouping, currency, percent, compact… through Intl.NumberFormat.'],
    ['prefix / suffix', 'ReactNode', '-', 'Around the number.'],
    ['startOnView', 'boolean', 'true', 'Wait until it is on screen before the first count.'],
    ['animateOnChange', 'boolean', 'true', 'Count from the old value to a new one.'],
    ['as', 'ElementType', "'span'", 'Element to render.'],
    ['classNames', 'object', '-', 'number, prefix, suffix.'],
  ],
};
