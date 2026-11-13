import { forwardRef, useId } from 'react';
import { colorVars, splitGlassProps } from '../../context.js';
import { useLiquidGlass } from '../../hooks/useLiquidGlass';
import { toneColor } from '../../lib/tones.js';
import { cn } from '../../utils';

const HEIGHTS = { xs: 3, sm: 5, md: 8, lg: 12, xl: 18 };

const defaultFormat = (value, max, min) => `${Math.round(((value - min) / (max - min || 1)) * 100)}%`;

/**
 * Progress bar. Shows how far along something is (uploads, quotas, goals),
 * or an indeterminate sweep while you don't know yet.
 *
 * @param {number} [value] omit (or set indeterminate) for an unknown amount
 * @param {number} [min=0] / [max=100]
 * @param {import('react').ReactNode} [label] text above the bar
 * @param {boolean} [showValue=false] value text above the bar, right-aligned
 * @param {(value, max, min) => ReactNode} [format] default "42%"
 * @param {'accent'|'positive'|'negative'|'warning'|'info'|'neutral'|string} [tone='accent']
 * @param {string} [trackColor]
 * @param {'xs'|'sm'|'md'|'lg'|'xl'|number} [size='md'] bar height (3 / 5 / 8 / 12 / 18 px)
 * @param {boolean} [indeterminate]
 * @param {'flat'|'glass'} [appearance='flat'] glass = the track is a liquid-glass capsule (use size lg/xl)
 * @param {{ value: number, tone?: string, label?: string }[]} [segments] stacked parts instead of one value
 * @param {{ header?, label?, value?, track?, fill? }} [classNames]
 */
export const GlassProgress = forwardRef(function GlassProgress(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const {
    value,
    min = 0,
    max = 100,
    label,
    showValue = false,
    format = defaultFormat,
    tone = 'accent',
    trackColor,
    size = 'md',
    indeterminate: indeterminateProp,
    appearance = 'flat',
    segments,
    classNames = {},
    className,
    style,
    onPointerMove,
    onPointerLeave,
    'aria-label': ariaLabel,
    ...dom
  } = rest;

  const labelId = useId();
  const h = typeof size === 'number' ? size : (HEIGHTS[size] ?? HEIGHTS.md);
  const indeterminate = indeterminateProp ?? (value == null && !segments);
  const span = max - min || 1;
  const clamped = Math.min(max, Math.max(min, value ?? min));
  const pct = ((clamped - min) / span) * 100;
  const isGlass = appearance === 'glass';
  const g = useLiquidGlass({ thickness: Math.max(4, Math.round(h * 0.6)), refraction: 40, shadow: 0.2, ...glass, onPointerMove, onPointerLeave }, null);
  const color = toneColor(tone, 'accent');
  const total = segments ? segments.reduce((s, x) => s + x.value, 0) : 0;

  return (
    <div ref={ref} className={cn('flex w-full min-w-0 flex-col gap-2', className)} style={{ ...colorVars(glass.colors), ...style }} {...dom}>
      {(label || (showValue && !indeterminate)) && (
        <div className={cn('flex items-baseline justify-between gap-3 text-[13px]', classNames.header)}>
          {label && (
            <span id={labelId} className={cn('min-w-0 truncate font-medium', classNames.label)}>
              {label}
            </span>
          )}
          {showValue && !indeterminate && (
            <span className={cn('ml-auto shrink-0 text-(--lg-muted) tabular-nums', classNames.value)}>
              {segments ? format(total, max, min) : format(clamped, max, min)}
            </span>
          )}
        </div>
      )}
      <div
        ref={isGlass ? g.ref : undefined}
        role="progressbar"
        aria-labelledby={label ? labelId : undefined}
        aria-label={label ? undefined : ariaLabel}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={indeterminate ? undefined : segments ? total : clamped}
        aria-valuetext={indeterminate ? undefined : String(segments ? format(total, max, min) : format(clamped, max, min))}
        className={cn('relative w-full overflow-hidden rounded-full', isGlass ? 'glass [--lg-radius:9999px]' : 'bg-(--lg-track)', classNames.track)}
        style={{ height: h, ...(trackColor ? { background: trackColor } : null), ...(isGlass ? g.style : null) }}
        {...(isGlass ? g.dataProps : null)}
      >
        {isGlass && g.filter}
        {indeterminate ? (
          <span className={cn('lg-progress-sweep absolute inset-y-0 left-0 w-2/5 rounded-full', classNames.fill)} style={{ background: color }} />
        ) : segments ? (
          <span className="absolute inset-0 flex gap-[2px]">
            {segments.map((sgm, i) => (
              <span
                key={sgm.label ?? i}
                title={sgm.label}
                className={cn('h-full first:rounded-l-full last:rounded-r-full transition-[width] duration-700 ease-out motion-reduce:transition-none', classNames.fill)}
                style={{ width: `${(sgm.value / span) * 100}%`, background: toneColor(sgm.tone ?? 'accent', 'accent') }}
              />
            ))}
          </span>
        ) : (
          <span
            className={cn('absolute inset-y-0 left-0 rounded-full transition-[width] duration-700 ease-out motion-reduce:transition-none', classNames.fill)}
            style={{ width: `${pct}%`, background: color }}
          />
        )}
      </div>
    </div>
  );
});
