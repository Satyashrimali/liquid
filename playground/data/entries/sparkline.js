import { SparklineDemo } from '../../demos/SparklineDemo';
import { imp, jsx } from '../../lib/codegen';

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
  group: 'Data Display',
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
