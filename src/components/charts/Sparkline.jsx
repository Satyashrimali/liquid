import { useId } from 'react';
import { areaPath, linePath, toPoints } from '../../lib/sparkline.js';
import { cn } from '../../utils';

const VB_WIDTH = 100;

/**
 * Tiny inline chart for trends inside cards and table cells. Stretches to its
 * container's width. For full charts, use any chart library inside a GlassCard.
 *
 * @param {number[]} data
 * @param {'line'|'area'|'bar'} [type='line']
 * @param {string} [color='currentColor'] any CSS colour
 * @param {number} [height=40] px
 * @param {number|string} [width='100%']
 * @param {number} [strokeWidth=2]
 * @param {boolean} [smooth=true] curved line instead of straight segments
 * @param {number} [fillOpacity=0.3] area gradient strength
 * @param {number} [barGap=0.3] gap between bars, as a share of each slot (0–0.9)
 * @param {number} [min] / [max] fix the vertical scale
 */
export function Sparkline({
  data = [],
  type = 'line',
  color = 'currentColor',
  height = 40,
  width = '100%',
  strokeWidth = 2,
  smooth = true,
  fillOpacity = 0.3,
  barGap = 0.3,
  min,
  max,
  className,
  style,
  'aria-label': ariaLabel,
  ...rest
}) {
  const gradientId = `lgspark${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const values = data.filter((v) => Number.isFinite(v));
  const pad = type === 'bar' ? 0 : strokeWidth;
  const svgProps = {
    viewBox: `0 0 ${VB_WIDTH} ${height}`,
    preserveAspectRatio: 'none',
    width,
    height,
    role: ariaLabel ? 'img' : undefined,
    'aria-label': ariaLabel,
    'aria-hidden': ariaLabel ? undefined : true,
    className: cn('block overflow-visible', className),
    style: { color, ...style },
    ...rest,
  };

  if (values.length === 0) return <svg {...svgProps} />;

  if (type === 'bar') {
    const lo = Math.min(0, min ?? Math.min(...values));
    const hi = max ?? Math.max(...values);
    const span = hi - lo || 1;
    const slot = VB_WIDTH / values.length;
    const w = slot * (1 - Math.min(0.9, Math.max(0, barGap)));
    return (
      <svg {...svgProps}>
        {values.map((v, i) => {
          const h = Math.max(1, ((v - lo) / span) * height);
          return <rect key={i} x={i * slot + (slot - w) / 2} y={height - h} width={w} height={h} rx={Math.min(w / 2, 1.5)} fill="currentColor" />;
        })}
      </svg>
    );
  }

  const points = toPoints(values, VB_WIDTH, height, { min, max, pad });
  return (
    <svg {...svgProps}>
      {type === 'area' && (
        <>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="currentColor" stopOpacity={fillOpacity} />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={areaPath(points, height, smooth)} fill={`url(#${gradientId})`} />
        </>
      )}
      <path
        d={linePath(points, smooth)}
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
