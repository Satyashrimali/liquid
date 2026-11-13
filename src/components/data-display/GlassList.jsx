import { forwardRef } from 'react';
import { cn } from '../../utils';
import { SurfaceOrDiv } from '../shared/SurfaceOrDiv';

const DENSITY = {
  compact: { row: 'min-h-10 py-2', gap: 'gap-2.5', edge: 'px-3' },
  normal: { row: 'min-h-13 py-2.5', gap: 'gap-3', edge: 'px-4' },
  comfortable: { row: 'min-h-16 py-3.5', gap: 'gap-3.5', edge: 'px-5' },
};

const CHEVRON = (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m9 6 6 6-6 6" />
  </svg>
);

/**
 * iOS-style list of rows on glass: leading icon/avatar, title, subtitle,
 * trailing content (value, badge, switch), chevron when clickable. Inset
 * dividers start after the leading content, like Settings.
 *
 * Item shape: { id?, leading?, title, subtitle?, trailing?, onClick?, href?, disabled?, selected?, tone?, className?, style? }
 *
 * @param {object[]} items
 * @param {(item, event) => void} [onItemClick] makes every row clickable
 * @param {(item, ctx) => ReactNode} [renderItem] replace a row's inner content
 * @param {import('react').ReactNode} [title] / [description] heading above the rows
 * @param {import('react').ReactNode} [footer] under the rows
 * @param {'inset'|'full'|'none'} [dividers='inset']
 * @param {'compact'|'normal'|'comfortable'} [density='normal']
 * @param {boolean} [showChevron] default: on for clickable rows
 * @param {boolean} [surface=true] own glass background; false to sit inside a card
 * @param {ReactNode} [empty] shown when items is empty
 * @param {import('react').ElementType} [linkAs] component for rows with href (router Link gets `to`)
 * @param {{ header?, title?, description?, list?, item?, row?, leading?, content?, text?, itemTitle?, subtitle?, trailing?, chevron?, footer?, empty? }} [classNames]
 */
export const GlassList = forwardRef(function GlassList(
  {
    items = [],
    onItemClick,
    renderItem,
    title,
    description,
    footer,
    dividers = 'inset',
    density = 'normal',
    showChevron,
    surface = true,
    empty = 'Nothing here yet',
    linkAs,
    classNames = {},
    className,
    style,
    ...rest
  },
  ref,
) {
  const D = DENSITY[density] ?? DENSITY.normal;

  return (
    <SurfaceOrDiv ref={ref} surface={surface} className={cn('flex min-w-0 flex-col overflow-hidden', className)} style={style} {...rest}>
      {(title || description) && (
        <div className={cn('pt-4 pb-2', D.edge, classNames.header)}>
          {title && <div className={cn('text-[17px] font-semibold', classNames.title)}>{title}</div>}
          {description && <div className={cn('mt-0.5 text-[13px] text-(--lg-muted)', classNames.description)}>{description}</div>}
        </div>
      )}

      {items.length === 0 ? (
        <div className={cn('px-4 py-10 text-center text-[14px] text-(--lg-muted)', classNames.empty)}>{empty}</div>
      ) : (
        <ul className={cn('m-0 list-none p-0', classNames.list)}>
          {items.map((item, i) => {
            const clickable = !item.disabled && Boolean(item.onClick || item.href || onItemClick);
            const chevron = showChevron ?? clickable;
            const first = i === 0;
            const line = !first && dividers !== 'none' ? 'border-t border-(--lg-divider)' : '';
            const ctx = { index: i, clickable };

            const inner = renderItem ? (
              renderItem(item, ctx)
            ) : (
              <>
                {item.leading && <span className={cn('grid shrink-0 place-items-center', classNames.leading)}>{item.leading}</span>}
                <span className={cn('flex min-w-0 flex-1 items-center gap-3 self-stretch', D.row, dividers === 'inset' && line, classNames.content)}>
                  <span className={cn('min-w-0 flex-1', classNames.text)}>
                    <span className={cn('block truncate text-[15px] leading-snug', classNames.itemTitle)} style={item.tone ? { color: item.tone } : undefined}>
                      {item.title}
                    </span>
                    {item.subtitle && <span className={cn('block truncate text-[13px] leading-snug text-(--lg-muted)', classNames.subtitle)}>{item.subtitle}</span>}
                  </span>
                  {item.trailing != null && <span className={cn('flex shrink-0 items-center gap-2 text-[15px] text-(--lg-muted)', classNames.trailing)}>{item.trailing}</span>}
                  {chevron && <span className={cn('shrink-0 text-(--lg-muted) opacity-70', classNames.chevron)}>{CHEVRON}</span>}
                </span>
              </>
            );

            const rowClass = cn(
              'flex w-full min-w-0 items-center text-left',
              D.edge,
              D.gap,
              dividers === 'full' && line,
              clickable && 'cursor-pointer transition-colors hover:bg-(--lg-row-hover) active:bg-(--lg-active-fill) focus-visible:bg-(--lg-row-hover) focus-visible:outline-none',
              item.selected && 'bg-(--lg-row-selected)',
              item.disabled && 'opacity-45',
              classNames.row,
            );

            const onClick = clickable
              ? (e) => {
                  item.onClick?.(e);
                  onItemClick?.(item, e);
                }
              : undefined;

            const LinkComponent = linkAs ?? 'a';
            return (
              <li key={item.id ?? i} className={cn(classNames.item, item.className)} style={item.style} aria-current={item.selected ? 'true' : undefined}>
                {item.href && !item.disabled ? (
                  <LinkComponent
                    href={linkAs ? undefined : item.href}
                    to={linkAs ? item.href : undefined}
                    onClick={onClick}
                    className={cn(rowClass, 'text-inherit no-underline')}
                  >
                    {inner}
                  </LinkComponent>
                ) : clickable ? (
                  <button type="button" onClick={onClick} className={cn(rowClass, 'appearance-none border-0 bg-transparent font-[inherit] text-inherit')}>
                    {inner}
                  </button>
                ) : (
                  <div className={rowClass}>{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
      )}

      {footer && <div className={cn('border-t border-(--lg-divider) py-3 text-[13px] text-(--lg-muted)', D.edge, classNames.footer)}>{footer}</div>}
    </SurfaceOrDiv>
  );
});
