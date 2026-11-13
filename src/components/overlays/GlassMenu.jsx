import { forwardRef, useRef, useState } from 'react';
import { splitGlassProps } from '../../context.js';
import { useControllable } from '../../hooks/useControllable.js';
import { withTrigger } from '../../lib/trigger.js';
import { toneColor } from '../../lib/tones.js';
import { cn } from '../../utils';
import { GlassPopover } from './GlassPopover';

const SIZES = {
  sm: { item: 'min-h-8 gap-2.5 px-2.5 text-[13px] rounded-[8px]', panel: 'p-1', radius: 14 },
  md: { item: 'min-h-9 gap-3 px-3 text-[14px] rounded-[10px]', panel: 'p-1.5', radius: 16 },
  lg: { item: 'min-h-11 gap-3 px-3.5 text-[16px] rounded-[12px]', panel: 'p-2', radius: 20 },
};

const CHECK = (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

const CHEVRON = (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m9 6 6 6-6 6" />
  </svg>
);

const ITEM_SELECTOR = '[role^="menuitem"]:not([aria-disabled="true"])';

const ROW =
  'flex w-full shrink-0 cursor-pointer appearance-none items-center border-0 bg-transparent text-left font-[inherit] text-inherit no-underline outline-none ' +
  'transition-colors duration-150 hover:bg-(--lg-row-hover) focus-visible:bg-(--lg-row-hover) aria-disabled:pointer-events-none aria-disabled:opacity-40 ' +
  'aria-expanded:bg-(--lg-row-hover) [&_svg]:size-[1.15em] [&_svg]:shrink-0';

/**
 * Dropdown menu: a list of actions on glass, opened from a trigger.
 * Arrow keys, Home / End move between items; Enter or Space picks one;
 * Escape closes. Items can have icons, shortcuts, descriptions, a danger
 * tone, a check mark, be links, or open a submenu. Use `{ type: 'separator' }`
 * and `{ type: 'label', label }` to group them.
 *
 * Item shape: { label, value?, icon?, shortcut?, description?, onSelect?, href?, disabled?,
 *               checked?, tone?, color?, keepOpen?, items?, className?, style? }
 *   checked: true / false turns the item into a checkbox item with a check mark.
 *   tone: 'negative' (destructive), 'accent', any tone name or CSS colour.
 *   items: a nested item list; the row gets a › and opens a submenu beside it
 *          (on hover, → or Enter; ← or Escape closes it). Picking inside closes every level.
 *
 * @param {import('react').ReactElement} trigger e.g. <GlassButton>Options</GlassButton>
 * @param {object[]} items
 * @param {(item, event) => void} [onSelect] called for every item picked, submenus included
 * @param {boolean} [closeOnSelect=true]
 * @param {(item, state: { index }) => import('react').ReactNode} [renderItem] custom content of a row
 * @param {import('react').ElementType} [linkAs] component for items with href (router Link gets `to`)
 * @param {'sm'|'md'|'lg'} [size='md']
 * @param {string} [submenuPlacement='right-start'] where submenus open; flips when there's no room
 * @param {number} [submenuWidth] width of submenus (default: fits the content)
 * @param {string} [placement='bottom-start'] / [offset] / [open] / [defaultOpen] / [onOpenChange] / [width] as on GlassPopover
 * @param {{ root?, panel?, item?, icon?, label?, description?, shortcut?, check?, chevron?, separator?, groupLabel? }} [classNames]
 * Plus every glass setting (submenus use the same).
 */
export const GlassMenu = forwardRef(function GlassMenu(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const {
    trigger,
    items = [],
    onSelect,
    closeOnSelect = true,
    renderItem,
    linkAs,
    size = 'md',
    submenuPlacement = 'right-start',
    submenuWidth,
    open,
    defaultOpen = false,
    onOpenChange,
    classNames = {},
    className,
    _submenu = false, // internal: this menu is a submenu of another
    ...popover
  } = rest;

  const S = SIZES[size] ?? SIZES.md;
  const [isOpen, setOpenRaw] = useControllable(open, defaultOpen, onOpenChange);
  const [sub, setSub] = useState(null); // index of the open submenu
  const subByKey = useRef(false); // opened from the keyboard: move focus into it
  const setOpen = (v) => {
    setOpenRaw(v);
    if (!v) setSub(null);
  };

  // Arrow down / up on the trigger opens the menu.
  const menuTrigger = withTrigger(trigger, {
    onKeyDown: (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        setOpen(true);
      }
    },
  });

  const onKeyDown = (e) => {
    if (e.defaultPrevented) return; // handled by a submenu inside
    const panel = e.currentTarget;
    // Only this level's rows: a submenu's panel sits inside this one in the DOM.
    const list = [...panel.querySelectorAll(ITEM_SELECTOR)].filter((el) => el.closest('[data-lg-menu]') === panel);
    const i = list.indexOf(document.activeElement);
    const go = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: list.length - 1 }[e.key];
    if (go === undefined || !list.length) return;
    e.preventDefault();
    list[(go + list.length) % list.length].focus();
  };

  const rowContent = (item, index, checkable, hasSub) =>
    renderItem ? (
      renderItem(item, { index })
    ) : (
      <>
        {checkable && <span className={cn('grid w-[1.15em] shrink-0 place-items-center', !item.checked && 'invisible', classNames.check)}>{CHECK}</span>}
        {item.icon != null && <span className={cn('flex shrink-0 opacity-80', classNames.icon)}>{item.icon}</span>}
        <span className="flex min-w-0 flex-1 flex-col py-1.5">
          <span className={cn('truncate', classNames.label)}>{item.label}</span>
          {item.description != null && <span className={cn('text-[0.86em] text-(--lg-muted)', classNames.description)}>{item.description}</span>}
        </span>
        {item.shortcut != null && <kbd className={cn('ml-4 shrink-0 font-[inherit] text-[0.86em] text-(--lg-muted)', classNames.shortcut)}>{item.shortcut}</kbd>}
        {hasSub && <span className={cn('ml-2 flex shrink-0 text-(--lg-muted)', classNames.chevron)}>{CHEVRON}</span>}
      </>
    );

  const renderRow = (item, index, close) => {
    if (item.type === 'separator') return <div key={index} role="separator" className={cn('mx-2 my-1 h-px shrink-0 bg-(--lg-divider)', classNames.separator, item.className)} style={item.style} />;
    if (item.type === 'label')
      return (
        <div key={index} role="presentation" className={cn('px-3 pt-2 pb-1 text-[12px] font-medium text-(--lg-muted)', classNames.groupLabel, item.className)} style={item.style}>
          {item.label}
        </div>
      );

    const color = item.color ?? (item.tone ? toneColor(item.tone) : undefined);
    const rowClass = cn(ROW, S.item, classNames.item, item.className);

    if (item.items?.length) {
      const subOpen = sub === index;
      return (
        <GlassMenu
          key={item.value ?? index}
          {...glass}
          items={item.items}
          size={size}
          renderItem={renderItem}
          linkAs={linkAs}
          classNames={classNames}
          submenuPlacement={submenuPlacement}
          submenuWidth={submenuWidth}
          width={submenuWidth}
          placement={submenuPlacement}
          offset={4}
          _submenu
          autoFocus={subByKey.current}
          open={subOpen}
          onOpenChange={(v) => setSub(v ? index : null)}
          closeOnSelect={closeOnSelect}
          onSelect={(picked, e) => {
            onSelect?.(picked, e);
            if (closeOnSelect && !picked.keepOpen) close();
          }}
          trigger={
            <button
              type="button"
              role="menuitem"
              tabIndex={-1}
              aria-disabled={item.disabled || undefined}
              onPointerEnter={() => {
                subByKey.current = false;
                if (!item.disabled) setSub(index);
              }}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight' || e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  subByKey.current = true;
                  if (subOpen) {
                    // Already open from hover: just move focus into it.
                    const panel = document.getElementById(e.currentTarget.getAttribute('aria-controls'));
                    panel?.querySelector(ITEM_SELECTOR)?.focus();
                  } else setSub(index);
                }
              }}
              onClick={(e) => {
                subByKey.current = e.detail === 0; // keyboard "click"
                e.preventDefault(); // keep the popover's own toggle from closing it again
                if (!item.disabled) setSub(index);
              }}
              className={rowClass}
              style={{ color, ...item.style }}
            >
              {rowContent(item, index, false, true)}
            </button>
          }
        />
      );
    }

    const checkable = item.checked !== undefined;
    const Tag = item.href ? (linkAs ?? 'a') : 'button';
    return (
      <Tag
        key={item.value ?? index}
        role={checkable ? 'menuitemcheckbox' : 'menuitem'}
        aria-checked={checkable ? item.checked : undefined}
        aria-disabled={item.disabled || undefined}
        tabIndex={-1}
        type={Tag === 'button' ? 'button' : undefined}
        href={Tag === 'a' ? item.href : undefined}
        to={Tag !== 'a' && Tag !== 'button' ? item.href : undefined}
        onPointerEnter={() => setSub(null)}
        onClick={(e) => {
          if (item.disabled) return e.preventDefault();
          item.onSelect?.(item, e);
          onSelect?.(item, e);
          if (closeOnSelect && !item.keepOpen) close();
        }}
        className={rowClass}
        style={{ color, ...item.style }}
      >
        {rowContent(item, index, checkable, false)}
      </Tag>
    );
  };

  return (
    <GlassPopover
      ref={ref}
      {...glass}
      {...popover}
      trigger={menuTrigger}
      open={isOpen}
      onOpenChange={setOpen}
      role="menu"
      radius={glass.radius ?? S.radius}
      className={cn('flex min-w-48 flex-col', S.panel, className)}
      classNames={{ root: classNames.root, panel: classNames.panel }}
      data-lg-menu=""
      onKeyDown={(e) => {
        // ← inside a submenu goes back to its row (Escape is handled by the popover).
        if (e.key === 'ArrowLeft' && _submenu && !e.defaultPrevented) {
          e.preventDefault();
          const panelId = e.currentTarget.parentElement?.id;
          setOpen(false);
          if (panelId) document.querySelector(`[aria-controls="${CSS.escape(panelId)}"]`)?.focus();
          return;
        }
        onKeyDown(e);
      }}
    >
      {({ close }) => items.map((item, index) => renderRow(item, index, close))}
    </GlassPopover>
  );
});
