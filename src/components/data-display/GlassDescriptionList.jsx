import { forwardRef } from 'react';
import { cn } from '../../utils';
import { SurfaceOrDiv } from '../shared/SurfaceOrDiv';

/**
 * Label → value details: order summaries, specs, account info. Semantic <dl>.
 *
 * Item shape: { label, value, hint?, span?, tone? }  (span = grid columns to cover)
 *
 * @param {object[]} items
 * @param {'rows'|'stacked'|'grid'} [layout='rows'] rows: label left, value right; stacked: label above value; grid: stacked in columns
 * @param {number} [columns=2] for layout='grid'
 * @param {boolean} [dividers=true] hairlines between rows
 * @param {number|string} [labelWidth] fixed label column width (rows layout)
 * @param {'left'|'right'} [valueAlign='right'] rows layout
 * @param {'sm'|'md'|'lg'} [size='md']
 * @param {boolean} [surface=false] own glass background (otherwise meant to sit inside a card)
 * @param {ReactNode} [title]
 * @param {{ title?, list?, item?, label?, value?, hint? }} [classNames]
 */
export const GlassDescriptionList = forwardRef(function GlassDescriptionList(
  {
    items = [],
    layout = 'rows',
    columns = 2,
    dividers = true,
    labelWidth,
    valueAlign = 'right',
    size = 'md',
    surface = false,
    title,
    classNames = {},
    className,
    style,
    ...rest
  },
  ref,
) {
  const text = { sm: 'text-[13px]', md: 'text-[14px]', lg: 'text-[16px]' }[size] ?? 'text-[14px]';
  const pad = { sm: 'py-2', md: 'py-3', lg: 'py-4' }[size] ?? 'py-3';
  const grid = layout === 'grid';
  const rows = layout === 'rows';

  return (
    <SurfaceOrDiv ref={ref} surface={surface} className={cn('min-w-0', surface && 'p-5', text, className)} style={style} {...rest}>
      {title && <div className={cn('mb-2 text-[17px] font-semibold', classNames.title)}>{title}</div>}
      <dl
        className={cn('m-0', grid ? 'grid gap-x-6' : 'flex flex-col', classNames.list)}
        style={grid ? { gridTemplateColumns: `repeat(${Math.max(1, columns)}, minmax(0, 1fr))` } : undefined}
      >
        {items.map((item, i) => (
          <div
            key={item.id ?? (typeof item.label === 'string' ? item.label : i)}
            className={cn(
              rows ? 'flex items-baseline justify-between gap-4' : 'flex flex-col gap-1',
              pad,
              dividers && (grid ? i >= columns && 'border-t border-(--lg-divider)' : i > 0 && 'border-t border-(--lg-divider)'),
              classNames.item,
              item.className,
            )}
            style={{ ...(grid && item.span ? { gridColumn: `span ${Math.min(item.span, columns)}` } : null), ...item.style }}
          >
            <dt className={cn('m-0 shrink-0 text-(--lg-muted)', grid || layout === 'stacked' ? 'text-[0.86em]' : '', classNames.label)} style={rows && labelWidth ? { width: labelWidth } : undefined}>
              {item.label}
            </dt>
            <dd
              className={cn('m-0 min-w-0 font-medium', rows && valueAlign === 'right' && 'text-right', rows && 'flex-1', classNames.value)}
              style={item.tone ? { color: item.tone } : undefined}
            >
              {item.value ?? '—'}
              {item.hint && <span className={cn('block text-[0.86em] font-normal text-(--lg-muted)', classNames.hint)}>{item.hint}</span>}
            </dd>
          </div>
        ))}
      </dl>
    </SurfaceOrDiv>
  );
});
