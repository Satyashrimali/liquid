import { forwardRef } from 'react';
import { cn } from '../../utils';
import { GlassCard } from '../surfaces/GlassCard';
import { AnimatedNumber } from './AnimatedNumber';
import { Sparkline } from './Sparkline';

const SIZES = {
  sm: { value: 'text-2xl', label: 'text-[12.5px]', chart: 32 },
  md: { value: 'text-[32px]', label: 'text-[13px]', chart: 44 },
  lg: { value: 'text-[44px]', label: 'text-[14px]', chart: 60 },
};

const TREND_COLOR = { good: 'var(--lg-positive)', bad: 'var(--lg-negative)', neutral: 'var(--lg-muted)' };

const arrow = (d) => (
  <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);
const ARROWS = { up: arrow('M12 19V5m-6 6 6-6 6 6'), down: arrow('M12 5v14m6-6-6 6-6-6'), neutral: arrow('M5 12h14') };

/** 'up' | 'down' | 'neutral' from a number or a '+4%' / '-2' style string. */
function trendOf(delta) {
  if (typeof delta === 'number') return delta > 0 ? 'up' : delta < 0 ? 'down' : 'neutral';
  if (typeof delta === 'string') return /^\s*[-−]/.test(delta) ? 'down' : /^\s*\+/.test(delta) ? 'up' : 'neutral';
  return 'neutral';
}

const defaultDeltaFormat = (d) => `${d > 0 ? '+' : ''}${d}%`;

/**
 * Metric card for dashboards: label, big value, change versus a previous
 * period, optional icon and sparkline. Accepts every GlassCard prop
 * (media, footer, actions, interactive, as, padding…) and every glass setting.
 *
 * @param {import('react').ReactNode} label
 * @param {number | string | import('react').ReactNode} value
 * @param {(value) => import('react').ReactNode} [format] e.g. v => `$${v.toLocaleString()}` (must return text when `animate` is on)
 * @param {boolean | { duration?, from?, easing?, decimals?, startOnView? }} [animate] count up to a numeric value (AnimatedNumber options)
 * @param {string} [prefix] / [suffix] put around a numeric value ('$', '%', ' ms')
 * @param {number | string} [delta] change, e.g. 12.4 (→ "+12.4%") or '-3 users'
 * @param {(delta: number) => import('react').ReactNode} [deltaFormat]
 * @param {import('react').ReactNode} [deltaLabel] e.g. 'vs last week'
 * @param {'up'|'down'|'neutral'} [trend] worked out from delta when omitted
 * @param {boolean} [invertTrend] treat "down" as good (costs, latency, churn)
 * @param {import('react').ReactNode} [icon]
 * @param {number[]} [data] sparkline values
 * @param {'line'|'area'|'bar'} [chart='area']
 * @param {string} [chartColor] defaults to the trend colour
 * @param {number} [chartHeight]
 * @param {'sm'|'md'|'lg'} [size='md']
 * @param {boolean} [loading] skeleton placeholders
 * @param {{ label?, value?, delta?, deltaLabel?, icon?, chart? } & GlassCard['classNames']} [classNames]
 */
export const GlassStatCard = forwardRef(function GlassStatCard(
  {
    label,
    value,
    format,
    animate = false,
    prefix = '',
    suffix = '',
    delta,
    deltaFormat = defaultDeltaFormat,
    deltaLabel,
    trend: trendProp,
    invertTrend = false,
    icon,
    data,
    chart = 'area',
    chartColor,
    chartHeight,
    size = 'md',
    loading = false,
    classNames = {},
    children,
    ...cardProps
  },
  ref,
) {
  const S = SIZES[size] ?? SIZES.md;
  const trend = trendProp ?? trendOf(delta);
  const mood = trend === 'neutral' ? 'neutral' : (trend === 'up') !== invertTrend ? 'good' : 'bad';
  const color = TREND_COLOR[mood];
  const shown =
    animate && typeof value === 'number' ? (
      <AnimatedNumber value={value} prefix={prefix || undefined} suffix={suffix || undefined} format={format} {...(typeof animate === 'object' ? animate : null)} />
    ) : format ? (
      format(value)
    ) : typeof value === 'number' ? (
      `${prefix}${value.toLocaleString()}${suffix}`
    ) : (
      value
    );
  const hasChart = Array.isArray(data) && data.length > 1 && chart !== 'none';
  const { label: labelCls, value: valueCls, delta: deltaCls, deltaLabel: deltaLabelCls, icon: iconCls, chart: chartCls, ...cardClassNames } = classNames;

  const bar = (w, h) => <span className="block animate-pulse rounded-full bg-(--lg-divider) motion-reduce:animate-none" style={{ width: w, height: h }} />;

  return (
    <GlassCard ref={ref} classNames={cardClassNames} aria-busy={loading || undefined} {...cardProps}>
      <div className="flex items-start justify-between gap-3">
        <div className={cn('min-w-0 font-medium text-(--lg-muted)', S.label, labelCls)}>{loading ? bar(90, 10) : label}</div>
        {icon && (
          <div className={cn('grid size-9 shrink-0 place-items-center rounded-xl bg-(--lg-field)', iconCls)} aria-hidden="true">
            {icon}
          </div>
        )}
      </div>

      <div className={cn('mt-1.5 leading-none font-semibold tracking-tight tabular-nums', S.value, valueCls)}>
        {loading ? <span className="inline-block py-1">{bar(140, '0.75em')}</span> : shown}
      </div>

      {(delta != null || deltaLabel) && !loading && (
        <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px]">
          {delta != null && (
            <span
              className={cn('inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-semibold tabular-nums', deltaCls)}
              style={{ color, background: `color-mix(in srgb, ${color} 16%, transparent)` }}
            >
              {ARROWS[trend]}
              {typeof delta === 'number' ? deltaFormat(delta) : delta}
            </span>
          )}
          {deltaLabel && <span className={cn('text-(--lg-muted)', deltaLabelCls)}>{deltaLabel}</span>}
        </div>
      )}

      {hasChart && (
        <div className={cn('mt-4', chartCls)}>
          {loading ? bar('100%', chartHeight ?? S.chart) : <Sparkline data={data} type={chart} color={chartColor ?? color} height={chartHeight ?? S.chart} />}
        </div>
      )}

      {children}
    </GlassCard>
  );
});
