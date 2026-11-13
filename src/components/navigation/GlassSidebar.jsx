import { forwardRef } from 'react';
import { splitGlassProps } from '../../context.js';
import { useControllable } from '../../hooks/useControllable.js';
import { cn } from '../../utils';
import { GlassSurface } from '../surfaces/GlassSurface';

export const SIDEBAR_LABELS = { nav: 'Sidebar', collapse: 'Collapse sidebar', expand: 'Expand sidebar' };

const TOGGLE_ICON = (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="4" width="18" height="16" rx="3" />
    <path d="M9 4v16" />
  </svg>
);

const SIZES = {
  sm: 'h-9 gap-2.5 px-2.5 text-[13px] [&_svg]:size-[18px]',
  md: 'h-10 gap-3 px-3 text-[14px] [&_svg]:size-5',
  lg: 'h-12 gap-3.5 px-3.5 text-[15px] [&_svg]:size-[22px]',
};

const ITEM =
  'flex w-full min-w-0 cursor-pointer appearance-none items-center rounded-[12px] border-0 bg-transparent text-left font-[inherit] font-medium text-inherit no-underline ' +
  'opacity-75 transition-[opacity,background-color,color] duration-200 hover:bg-(--lg-row-hover) hover:opacity-100 ' +
  'aria-[current=page]:bg-(--lg-active-fill) aria-[current=page]:text-[color:var(--lg-active-text,inherit)] aria-[current=page]:opacity-100 ' +
  'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-current [&_svg]:shrink-0';

/**
 * Vertical navigation for apps and dashboards: header, grouped links with
 * icons and badges, footer. Collapses to an icon-only rail.
 *
 * Section shape: { title?, items }
 * Item shape: { value?, label, icon?, href?, onClick?, badge?, active?, disabled?,
 *               color?, background?, activeColor?, activeBackground?, className?, style? }
 *   color / background highlight one item all the time; activeColor / activeBackground only while it is selected.
 *
 * @param {object[]} [sections] grouped items
 * @param {object[]} [items] shorthand for a single untitled section
 * @param {string} [value] / [defaultValue] / [onChange] selected item's `value`, controlled or not (an item's own `active` wins)
 * @param {boolean} [collapsed] / [defaultCollapsed] / [onCollapsedChange] icon-only rail, controlled or not
 * @param {boolean} [collapsible=false] show the built-in collapse button
 * @param {import('react').ReactNode | ((ctx: { collapsed: boolean }) => import('react').ReactNode)} [header] brand area
 * @param {import('react').ReactNode | ((ctx: { collapsed: boolean }) => import('react').ReactNode)} [footer] e.g. the signed-in user
 * @param {import('react').ReactNode | ((ctx: { collapsed: boolean }) => import('react').ReactNode)} [children] extra content under the links,
 *   inside the scrolling area (e.g. a GlassConversationList of recent chats)
 * @param {number|string} [width=260]
 * @param {number|string} [collapsedWidth=68]
 * @param {number|string} [height='100%'] fills its parent by default; '100dvh' for the whole page, or any number / CSS length
 * @param {boolean} [sticky=false] stay in view while the page scrolls (use with height="100dvh")
 * @param {number|string} [top=0] sticky offset
 * @param {'sm'|'md'|'lg'} [size='md'] row height, text and icon size
 * @param {object} [colors] { background, text, muted, hover, active, activeText, divider, border }: the whole sidebar's colours
 * @param {(item, ctx: { active: boolean, collapsed: boolean, index: number }) => import('react').ReactNode} [renderItem] replace a row's inner content
 * @param {import('react').ElementType} [linkAs] component for items with href, e.g. a router NavLink (gets `to` = href)
 * @param {import('react').ElementType} [as='aside']
 * @param {Partial<typeof SIDEBAR_LABELS>} [labels]
 * @param {{ header?, toggle?, nav?, section?, sectionTitle?, list?, item?, icon?, label?, badge?, content?, footer? }} [classNames]
 * Plus every glass setting (radius defaults to 24).
 */
export const GlassSidebar = forwardRef(function GlassSidebar(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const {
    sections,
    items,
    value,
    defaultValue,
    onChange,
    collapsed,
    defaultCollapsed = false,
    onCollapsedChange,
    collapsible = false,
    header,
    footer,
    children,
    width = 260,
    collapsedWidth = 68,
    height = '100%',
    sticky = false,
    top = 0,
    size = 'md',
    renderItem: renderInner,
    linkAs,
    as = 'aside',
    labels,
    classNames = {},
    className,
    style,
    ...dom
  } = rest;

  const L = { ...SIDEBAR_LABELS, ...labels };
  const [selected, setSelected] = useControllable(value, defaultValue ?? null, onChange);
  const [rail, setRail] = useControllable(collapsed, defaultCollapsed, onCollapsedChange);
  const groups = sections ?? (items ? [{ items }] : []);
  const slot = (node) => (typeof node === 'function' ? node({ collapsed: rail }) : node);

  const renderItem = (item, i) => {
    const active = item.active ?? (item.value != null && item.value === selected);
    const Component = item.href && !item.disabled ? (linkAs ?? 'a') : 'button';
    const custom = item.color || item.background;
    return (
      <li key={item.value ?? item.href ?? i}>
        <Component
          href={Component === 'a' ? item.href : undefined}
          to={Component !== 'a' && Component !== 'button' ? item.href : undefined}
          type={Component === 'button' ? 'button' : undefined}
          disabled={Component === 'button' ? item.disabled : undefined}
          aria-current={active ? 'page' : undefined}
          aria-label={rail && typeof item.label === 'string' ? item.label : undefined}
          title={rail && typeof item.label === 'string' ? item.label : undefined}
          onClick={(e) => {
            item.onClick?.(e);
            if (item.value != null) setSelected(item.value);
          }}
          className={cn(
            ITEM,
            SIZES[size] ?? SIZES.md,
            rail && 'justify-center px-0',
            custom && 'opacity-100',
            item.disabled && 'pointer-events-none opacity-35',
            classNames.item,
            item.className,
          )}
          style={{
            color: (active && item.activeColor) || item.color,
            background: active ? (item.activeBackground ?? item.background) : item.background,
            ...item.style,
          }}
        >
          {renderInner ? (
            renderInner(item, { active, collapsed: rail, index: i })
          ) : (
            <>
              {item.icon && <span className={cn('grid shrink-0 place-items-center', classNames.icon)}>{item.icon}</span>}
              {!rail && <span className={cn('min-w-0 flex-1 truncate', classNames.label)}>{item.label}</span>}
              {!rail && item.badge != null && <span className={cn('shrink-0 text-[12px] opacity-70', classNames.badge)}>{item.badge}</span>}
              {rail && !item.icon && <span className="truncate">{typeof item.label === 'string' ? item.label.slice(0, 2) : item.label}</span>}
            </>
          )}
        </Component>
      </li>
    );
  };

  return (
    <GlassSurface
      ref={ref}
      as={as}
      radius={24}
      {...glass}
      data-collapsed={rail || undefined}
      className={cn(
        'flex max-w-full shrink-0 flex-col overflow-hidden transition-[width] duration-300 ease-out motion-reduce:transition-none',
        sticky && 'sticky z-30 self-start',
        className,
      )}
      style={{ width: rail ? collapsedWidth : width, height, top: sticky ? top : undefined, ...style }}
      {...dom}
    >
      {(header != null || collapsible) && (
        <div className={cn('flex shrink-0 items-center gap-2 p-3 pb-2', rail && 'flex-col', classNames.header)}>
          {header != null && <div className={cn('flex min-w-0 flex-1 items-center gap-2.5 px-1 font-semibold tracking-tight', rail && 'justify-center px-0')}>{slot(header)}</div>}
          {collapsible && (
            <button
              type="button"
              aria-label={rail ? L.expand : L.collapse}
              aria-expanded={!rail}
              onClick={() => setRail((r) => !r)}
              className={cn(
                'grid size-9 shrink-0 cursor-pointer appearance-none place-items-center rounded-[10px] border-0 bg-transparent p-0 text-inherit opacity-70',
                'transition-[opacity,background-color] duration-200 hover:bg-(--lg-row-hover) hover:opacity-100 focus-visible:outline-2 focus-visible:outline-current',
                !header && !rail && 'ml-auto',
                classNames.toggle,
              )}
            >
              {TOGGLE_ICON}
            </button>
          )}
        </div>
      )}

      <nav aria-label={L.nav} className={cn('flex min-h-0 flex-1 flex-col gap-4 overflow-x-hidden overflow-y-auto p-3', classNames.nav)}>
        {groups.map((group, g) => (
          <div key={group.title ?? g} className={classNames.section}>
            {group.title && !rail && (
              <div className={cn('px-3 pb-1.5 text-[12px] font-medium text-(--lg-muted)', classNames.sectionTitle)}>{group.title}</div>
            )}
            {group.title && rail && g > 0 && <div className="mx-2 mb-3 border-t border-(--lg-divider)" />}
            <ul className={cn('m-0 flex list-none flex-col gap-0.5 p-0', classNames.list)}>{group.items.map(renderItem)}</ul>
          </div>
        ))}
        {children != null && <div className={cn('min-w-0', classNames.content)}>{slot(children)}</div>}
      </nav>

      {footer != null && <div className={cn('shrink-0 border-t border-(--lg-divider) p-3', rail && 'flex justify-center', classNames.footer)}>{slot(footer)}</div>}
    </GlassSurface>
  );
});
