import { forwardRef, useState } from 'react';
import { splitGlassProps } from '../../context.js';
import { useControllable } from '../../hooks/useControllable.js';
import { cn } from '../../utils';
import { GlassMenu } from '../overlays/GlassMenu';
import { SurfaceOrDiv } from '../shared/SurfaceOrDiv';
import { RenameInput } from './RenameInput';

export const CONVERSATION_LIST_LABELS = { list: 'Conversations', more: (title) => `More options for ${title}`, rename: 'Rename conversation', untitled: 'Untitled' };

const DOTS = (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true">
    <circle cx="5" cy="12" r="1.7" />
    <circle cx="12" cy="12" r="1.7" />
    <circle cx="19" cy="12" r="1.7" />
  </svg>
);

const CHEVRON = (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m9 6 6 6-6 6" />
  </svg>
);

const SIZES = {
  sm: { row: 'min-h-8 px-2.5 text-[13px] rounded-[9px] gap-2.5', title: 'text-[11.5px]', more: 'size-6' },
  md: { row: 'min-h-9 px-3 text-[14px] rounded-[10px] gap-3', title: 'text-[12px]', more: 'size-7' },
  lg: { row: 'min-h-11 px-3.5 text-[15px] rounded-[12px] gap-3', title: 'text-[13px]', more: 'size-8' },
};

/**
 * The list of chats in an AI app: "Starred" and "Recents" sections, the open
 * chat highlighted, a "…" menu on each row (shown on hover, focus and on the
 * open chat), inline rename, optional times, and an empty hint per section.
 * Put it inside a GlassSidebar (its `children`) or show it on its own page
 * with `surface`.
 *
 * Section shape: { title?, items, collapsible?, defaultCollapsed?, empty? }
 * Item shape: { value, title, time?, icon?, href?, subtitle?, badge?, disabled?, className?, style? }
 *
 * @param {object[]} [sections] grouped chats, e.g. Starred + Recents
 * @param {object[]} [items] shorthand for one untitled section
 * @param {string} [value] / [defaultValue] / [onChange] the open chat's value, controlled or not
 * @param {object[] | ((item) => object[])} [actions] GlassMenu items for the "…" menu (submenus allowed).
 *   Each action's onSelect gets (action, event); use onAction to know which chat it was for.
 * @param {(action, item) => void} [onAction] called when an action is picked, with the chat it belongs to
 * @param {(item, title: string) => void} [onRename] commit a rename. Rename starts from an action with `value: 'rename'`,
 *   or by double-clicking a title; Enter saves, Escape cancels.
 * @param {boolean} [showTime=false] show each item's `time` on the right
 * @param {'hover'|'always'|'never'} [showActions='hover'] when the "…" button is visible
 * @param {'sm'|'md'|'lg'} [size='md'] row height and text size
 * @param {boolean} [surface=false] put the list on its own glass surface (e.g. a full "Chats" page)
 * @param {import('react').ElementType} [linkAs] component for items with href, e.g. a router Link / NavLink (gets `to`)
 * @param {(item, ctx: { active, index }) => import('react').ReactNode} [renderItem] replace a row's inner content
 * @param {object} [colors] { text, muted, hover, active, activeText, divider }
 * @param {Partial<typeof CONVERSATION_LIST_LABELS>} [labels]
 * @param {{ root?, section?, sectionTitle?, list?, row?, link?, icon?, title?, time?, more?, empty?, input? }} [classNames]
 * Plus every glass setting (for `surface` and the "…" menu).
 */
export const GlassConversationList = forwardRef(function GlassConversationList(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const {
    sections,
    items,
    value,
    defaultValue,
    onChange,
    actions,
    onAction,
    onRename,
    showTime = false,
    showActions = 'hover',
    size = 'md',
    surface = false,
    linkAs,
    renderItem,
    labels,
    classNames = {},
    className,
    style,
    ...dom
  } = rest;

  const L = { ...CONVERSATION_LIST_LABELS, ...labels };
  const S = SIZES[size] ?? SIZES.md;
  const [selected, setSelected] = useControllable(value, defaultValue ?? null, onChange);
  const [menuFor, setMenuFor] = useState(null); // value whose "…" menu is open
  const [editing, setEditing] = useState(null); // value being renamed
  const [folded, setFolded] = useState(() => Object.fromEntries((sections ?? []).map((s, i) => [s.title ?? i, !!s.defaultCollapsed])));
  const groups = sections ?? (items ? [{ items }] : []);

  const startRename = (item) => {
    if (onRename) setEditing(item.value);
  };

  const renderRow = (item, index) => {
    const active = item.value === selected;
    const Tag = item.href && !item.disabled ? (linkAs ?? 'a') : 'button';
    const rowActions = typeof actions === 'function' ? actions(item) : actions;
    const title = item.title || L.untitled;

    if (editing === item.value)
      return (
        <li key={item.value} className={cn('flex items-center', S.row, 'bg-(--lg-active-fill)', classNames.row)}>
          <RenameInput
            initial={item.title ?? ''}
            label={L.rename}
            className={classNames.input}
            onDone={(next) => {
              setEditing(null);
              if (next != null && next.trim() && next !== item.title) onRename?.(item, next.trim());
            }}
          />
        </li>
      );

    return (
      <li
        key={item.value ?? index}
        data-active={active || undefined}
        data-menu-open={menuFor === item.value || undefined}
        className={cn(
          'group/row relative flex items-center transition-colors duration-150',
          'hover:bg-(--lg-row-hover) data-active:bg-(--lg-active-fill) data-active:text-[color:var(--lg-active-text,inherit)] data-menu-open:bg-(--lg-row-hover)',
          S.row,
          'px-0',
          item.disabled && 'pointer-events-none opacity-40',
          classNames.row,
          item.className,
        )}
        style={item.style}
      >
        <Tag
          href={Tag === 'a' ? item.href : undefined}
          to={Tag !== 'a' && Tag !== 'button' ? item.href : undefined}
          type={Tag === 'button' ? 'button' : undefined}
          aria-current={active ? 'page' : undefined}
          onClick={() => setSelected(item.value)}
          onDoubleClick={(e) => {
            if (!onRename) return;
            e.preventDefault();
            startRename(item);
          }}
          className={cn(
            'flex min-h-[inherit] min-w-0 flex-1 cursor-pointer appearance-none items-center gap-[inherit] self-stretch rounded-[inherit] border-0 bg-transparent text-left font-[inherit] text-inherit no-underline',
            'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-current',
            size === 'sm' ? 'pl-2.5' : size === 'lg' ? 'pl-3.5' : 'pl-3',
            classNames.link,
          )}
        >
          {renderItem ? (
            renderItem(item, { active, index })
          ) : (
            <>
              {item.icon != null && <span className={cn('flex shrink-0 opacity-75 [&_svg]:size-[1.1em]', classNames.icon)}>{item.icon}</span>}
              <span className="flex min-w-0 flex-1 flex-col py-1.5">
                <span className={cn('truncate', active ? 'font-medium' : 'opacity-90', classNames.title)}>{title}</span>
                {item.subtitle != null && <span className="truncate text-[0.86em] text-(--lg-muted)">{item.subtitle}</span>}
              </span>
              {item.badge != null && <span className="shrink-0 text-[12px] opacity-70">{item.badge}</span>}
              {showTime && item.time != null && (
                <span className={cn('shrink-0 text-[0.86em] text-(--lg-muted) transition-opacity', rowActions?.length && showActions !== 'never' && 'group-hover/row:opacity-0', classNames.time)}>
                  {item.time}
                </span>
              )}
            </>
          )}
          {/* room for the "…" button so long titles don't run under it */}
          {rowActions?.length && showActions !== 'never' ? <span aria-hidden="true" className={cn('shrink-0', S.more)} /> : null}
        </Tag>

        {rowActions?.length && showActions !== 'never' ? (
          <GlassMenu
            {...glass}
            size={size === 'lg' ? 'md' : 'sm'}
            placement="bottom-end"
            items={rowActions.map((a) =>
              a.type
                ? a
                : {
                    ...a,
                    onSelect: (action, e) => {
                      a.onSelect?.(action, e);
                      if (action.value === 'rename') startRename(item);
                      onAction?.(action, item);
                    },
                  },
            )}
            open={menuFor === item.value}
            onOpenChange={(v) => setMenuFor(v ? item.value : null)}
            trigger={
              <button
                type="button"
                aria-label={L.more(title)}
                className={cn(
                  'absolute top-1/2 right-1 grid -translate-y-1/2 cursor-pointer appearance-none place-items-center rounded-[8px] border-0 bg-transparent p-0 text-inherit',
                  'transition-[opacity,background-color] duration-150 hover:bg-(--lg-row-hover) focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-current',
                  showActions === 'hover' && 'opacity-0 group-hover/row:opacity-100 group-data-active/row:opacity-100 group-data-menu-open/row:opacity-100 [@media(hover:none)]:opacity-100',
                  S.more,
                  classNames.more,
                )}
              >
                {DOTS}
              </button>
            }
          />
        ) : null}
      </li>
    );
  };

  return (
    <SurfaceOrDiv
      ref={ref}
      surface={surface}
      {...glass}
      radius={glass.radius ?? 20}
      className={cn('flex min-w-0 flex-col gap-4 text-(--lg-text)', surface && 'p-2', classNames.root, className)}
      style={style}
      {...dom}
    >
      {groups.map((group, g) => {
        const key = group.title ?? g;
        const isFolded = group.collapsible && folded[key];
        return (
          <section key={key} aria-label={typeof group.title === 'string' ? group.title : undefined} className={classNames.section}>
            {group.title != null &&
              (group.collapsible ? (
                <button
                  type="button"
                  aria-expanded={!isFolded}
                  onClick={() => setFolded((f) => ({ ...f, [key]: !f[key] }))}
                  className={cn(
                    'group/title flex w-full cursor-pointer appearance-none items-center gap-1 border-0 bg-transparent px-3 pb-1.5 text-left font-[inherit] font-medium text-(--lg-muted) hover:text-inherit',
                    S.title,
                    classNames.sectionTitle,
                  )}
                >
                  {group.title}
                  <span className={cn('flex transition-transform duration-200 [&_svg]:size-[1.1em]', !isFolded && 'rotate-90')}>{CHEVRON}</span>
                </button>
              ) : (
                <div className={cn('px-3 pb-1.5 font-medium text-(--lg-muted)', S.title, classNames.sectionTitle)}>{group.title}</div>
              ))}
            {!isFolded &&
              (group.items?.length ? (
                <ul aria-label={typeof group.title === 'string' ? group.title : L.list} className={cn('m-0 flex list-none flex-col gap-0.5 p-0', classNames.list)}>
                  {group.items.map(renderRow)}
                </ul>
              ) : group.empty != null ? (
                <div className={cn('mx-1 rounded-[12px] border border-dashed border-(--lg-divider) px-4 py-4 text-center text-[13px] text-(--lg-muted)', classNames.empty)}>{group.empty}</div>
              ) : null)}
          </section>
        );
      })}
    </SurfaceOrDiv>
  );
});
