import { forwardRef } from 'react';
import { colorVars, splitGlassProps } from '../../context.js';
import { useLiquidGlass } from '../../hooks/useLiquidGlass';
import { toneColor } from '../../lib/tones.js';
import { cn } from '../../utils';

const defaultFormat = (value, max, min) => `${Math.round(((value - min) / (max - min || 1)) * 100)}%`;

/**
 * Circular progress — goals, storage, scores, activity rings. Put anything in
 * the middle, or let it show the percentage.
 *
 * @param {number} value
 * @param {number} [min=0] / [max=100]
 * @param {number} [size=96] px
 * @param {number} [strokeWidth=10] ring width in px (`thickness` is the glass rim, as everywhere)
 * @param {'accent'|'positive'|'negative'|'warning'|'info'|'neutral'|string} [tone='accent']
 * @param {string} [trackColor]
 * @param {boolean} [roundCaps=true]
 * @param {boolean} [showValue=true] percentage in the centre when there are no children
 * @param {(value, max, min) => ReactNode} [format]
 * @param {import('react').ReactNode} [label] small text under the value, inside the ring
 * @param {import('react').ReactNode} [children] replaces the centre content
 * @param {boolean} [surface=false] put the ring on a round glass disc
 * @param {{ svg?, track?, indicator?, center?, value?, label? }} [classNames]
 */
export const GlassProgressRing = forwardRef(function GlassProgressRing(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const {
    value = 0,
    min = 0,
    max = 100,
    size = 96,
    strokeWidth = 10,
    tone = 'accent',
    trackColor,
    roundCaps = true,
    showValue = true,
    format = defaultFormat,
    label,
    surface = false,
    classNames = {},
    className,
    style,
    children,
    onPointerMove,
    onPointerLeave,
    'aria-label': ariaLabel,
    ...dom
  } = rest;

  const g = useLiquidGlass({ thickness: Math.round(size * 0.18), refraction: 45, ...glass, onPointerMove, onPointerLeave }, null);
  const clamped = Math.min(max, Math.max(min, value));
  const fraction = (clamped - min) / (max - min || 1);
  const r = (size - strokeWidth) / 2 - (surface ? size * 0.08 : 0);
  const circumference = 2 * Math.PI * r;
  const text = format(clamped, max, min);

  return (
    <div
      ref={(el) => {
        if (surface) g.ref(el);
        if (typeof ref === 'function') ref(el);
        else if (ref) ref.current = el;
      }}
      role="progressbar"
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={clamped}
      aria-valuetext={typeof text === 'string' ? text : undefined}
      aria-label={ariaLabel ?? (typeof label === 'string' ? label : undefined)}
      className={cn('relative inline-grid shrink-0 place-items-center', surface && 'glass [--lg-radius:9999px]', className)}
      style={{ ...colorVars(glass.colors), width: size, height: size, ...(surface ? g.style : null), ...style }}
      {...(surface ? g.dataProps : null)}
      {...(surface ? g.handlers : null)}
      {...dom}
    >
      {surface && g.filter}
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className={cn('absolute inset-0 -rotate-90', classNames.svg)} aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={strokeWidth}
          stroke={trackColor ?? 'var(--lg-track)'}
          className={classNames.track}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={strokeWidth}
          stroke={toneColor(tone, 'accent')}
          strokeLinecap={roundCaps && fraction > 0 ? 'round' : 'butt'}
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - fraction)}
          className={cn('transition-[stroke-dashoffset] duration-700 ease-out motion-reduce:transition-none', classNames.indicator)}
        />
      </svg>
      <div className={cn('relative flex flex-col items-center justify-center text-center leading-none', classNames.center)}>
        {children ?? (
          <>
            {showValue && (
              <span className={cn('font-semibold tracking-tight tabular-nums', classNames.value)} style={{ fontSize: Math.max(11, size * 0.22) }}>
                {text}
              </span>
            )}
            {label && (
              <span className={cn('mt-1 text-(--lg-muted)', classNames.label)} style={{ fontSize: Math.max(9, size * 0.11) }}>
                {label}
              </span>
            )}
          </>
        )}
      </div>
    </div>
  );
});
