import { forwardRef } from 'react';
import { softFill, toneColor } from '../../lib/tones.js';
import { cn } from '../../utils';
import { SurfaceOrDiv } from '../shared/SurfaceOrDiv';

/**
 * Ranked horizontal bars with the label inside — top pages, countries,
 * referrers, sales by product. Bars scale to the largest value.
 *
 * Item shape: { label, value, icon?, href?, onClick?, tone?, id? }
 *
 * @param {object[]} items
 * @param {(value, item) => ReactNode} [format] value text, default thousands separators
 * @param {'none'|'desc'|'asc'} [sort='desc']
 * @param {number} [max] fix the scale (default: largest value)
 * @param {'accent'|'positive'|'negative'|'warning'|'info'|'neutral'|string} [tone='accent']
 * @param {number} [barOpacity=26] bar fill strength in %
 * @param {number} [barHeight=34] px
 * @param {number} [gap=6] px between rows
 * @param {number} [limit] show only the first N
 * @param {boolean} [showShare=false] add each item's share of the total, e.g. "42%"
 * @param {ReactNode} [labelHeader] / [valueHeader] column titles
 * @param {(item, event) => void} [onItemClick]
 * @param {boolean} [surface=false]
 * @param {{ header?, row?, bar?, label?, icon?, value?, share? }} [classNames]
 */
export const GlassBarList = forwardRef(function GlassBarList(
  {
    items = [],
    format = (v) => v.toLocaleString(),
    sort = 'desc',
    max,
    tone = 'accent',
    barOpacity = 26,
    barHeight = 34,
    gap = 6,
    limit,
    showShare = false,
    labelHeader,
    valueHeader,
    onItemClick,
    surface = false,
    classNames = {},
    className,
    style,
    ...rest
  },
  ref,
) {
  const sorted = sort === 'none' ? items : [...items].sort((a, b) => (sort === 'asc' ? a.value - b.value : b.value - a.value));
  const shown = limit ? sorted.slice(0, limit) : sorted;
  const top = max ?? Math.max(1, ...items.map((i) => i.value));
  const total = items.reduce((s, i) => s + i.value, 0) || 1;

  return (
    <SurfaceOrDiv ref={ref} surface={surface} className={cn('min-w-0', surface && 'p-5', className)} style={style} {...rest}>
      {(labelHeader || valueHeader) && (
        <div className={cn('mb-2 flex justify-between text-[12.5px] font-medium text-(--lg-muted)', classNames.header)}>
          <span>{labelHeader}</span>
          <span>{valueHeader}</span>
        </div>
      )}
      <ul className="m-0 flex list-none flex-col p-0" style={{ gap }}>
        {shown.map((item, i) => {
          const color = toneColor(item.tone ?? tone, 'accent');
          const clickable = Boolean(item.href || item.onClick || onItemClick);
          const Row = item.href ? 'a' : clickable ? 'button' : 'div';
          return (
            <li key={item.id ?? item.label ?? i} className={item.className} style={item.style}>
              <Row
                href={item.href}
                type={Row === 'button' ? 'button' : undefined}
                onClick={
                  clickable
                    ? (e) => {
                        item.onClick?.(e);
                        onItemClick?.(item, e);
                      }
                    : undefined
                }
                className={cn(
                  'group/bar flex w-full items-center gap-4 border-0 bg-transparent p-0 text-left font-[inherit] text-inherit no-underline',
                  clickable && 'cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--lg-text)',
                  classNames.row,
                )}
              >
                <span className="relative flex min-w-0 flex-1 items-center" style={{ height: barHeight }}>
                  <span
                    className={cn('absolute inset-y-0 left-0 rounded-[8px] transition-[width] duration-700 ease-out motion-reduce:transition-none', clickable && 'group-hover/bar:brightness-125', classNames.bar)}
                    style={{ width: `${Math.max(0, Math.min(100, (item.value / top) * 100))}%`, background: softFill(color, barOpacity) }}
                  />
                  <span className={cn('relative flex min-w-0 items-center gap-2 px-3 text-[14px]', classNames.label)}>
                    {item.icon && <span className={cn('grid shrink-0 place-items-center', classNames.icon)}>{item.icon}</span>}
                    <span className="truncate">{item.label}</span>
                  </span>
                </span>
                <span className={cn('shrink-0 text-right text-[14px] font-medium tabular-nums', classNames.value)}>
                  {format(item.value, item)}
                  {showShare && <span className={cn('ml-2 inline-block w-10 text-(--lg-muted)', classNames.share)}>{Math.round((item.value / total) * 100)}%</span>}
                </span>
              </Row>
            </li>
          );
        })}
      </ul>
    </SurfaceOrDiv>
  );
});
