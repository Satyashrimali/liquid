import { forwardRef } from 'react';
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

const ITEM_SELECTOR = '[role^="menuitem"]:not([aria-disabled="true"])';

/**
 * Dropdown menu: a list of actions on glass, opened from a trigger.
 * Arrow keys, Home / End move between items; Enter or Space picks one;
 * Escape closes. Items can have icons, shortcuts, descriptions, a danger
 * tone, a check mark, or be links. Use `{ type: 'separator' }` and
 * `{ type: 'label', label }` to group them.
 *
 * Item shape: { label, value?, icon?, shortcut?, description?, onSelect?, href?, disabled?,
 *               checked?, tone?, color?, keepOpen?, className?, style? }
 *   checked: true / false turns the item into a checkbox item with a check mark.
 *   tone: 'negative' (destructive), 'accent', any tone name or CSS colour.
 *
 * @param {import('react').ReactElement} trigger e.g. <GlassButton>Options</GlassButton>
 * @param {object[]} items
 * @param {(item, event) => void} [onSelect] called for every item picked
 * @param {boolean} [closeOnSelect=true]
 * @param {(item, state: { index }) => import('react').ReactNode} [renderItem] custom content of a row
 * @param {import('react').ElementType} [linkAs] component for items with href (router Link gets `to`)
 * @param {'sm'|'md'|'lg'} [size='md']
 * @param {string} [placement='bottom-start'] / [offset] / [open] / [defaultOpen] / [onOpenChange] / [width] as on GlassPopover
 * @param {{ root?, panel?, item?, icon?, label?, description?, shortcut?, check?, separator?, groupLabel? }} [classNames]
 * Plus every glass setting.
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
    open,
    defaultOpen = false,
    onOpenChange,
    classNames = {},
    className,
    ...popover
  } = rest;

  const S = SIZES[size] ?? SIZES.md;
  const [isOpen, setOpen] = useControllable(open, defaultOpen, onOpenChange);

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
    const list = [...e.currentTarget.querySelectorAll(ITEM_SELECTOR)];
    const i = list.indexOf(document.activeElement);
    const go = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: list.length - 1 }[e.key];
    if (go === undefined || !list.length) return;
    e.preventDefault();
    list[(go + list.length) % list.length].focus();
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
      onKeyDown={onKeyDown}
    >
      {({ close }) =>
        items.map((item, index) => {
          if (item.type === 'separator') return <div key={index} role="separator" className={cn('mx-2 my-1 h-px shrink-0 bg-(--lg-divider)', classNames.separator, item.className)} style={item.style} />;
          if (item.type === 'label')
            return (
              <div key={index} role="presentation" className={cn('px-3 pt-2 pb-1 text-[12px] font-medium text-(--lg-muted)', classNames.groupLabel, item.className)} style={item.style}>
                {item.label}
              </div>
            );

          const checkable = item.checked !== undefined;
          const Tag = item.href ? (linkAs ?? 'a') : 'button';
          const color = item.color ?? (item.tone ? toneColor(item.tone) : undefined);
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
              onClick={(e) => {
                if (item.disabled) return e.preventDefault();
                item.onSelect?.(item, e);
                onSelect?.(item, e);
                if (closeOnSelect && !item.keepOpen) close();
              }}
              className={cn(
                'flex w-full shrink-0 cursor-pointer appearance-none items-center border-0 bg-transparent text-left font-[inherit] text-inherit no-underline outline-none',
                'transition-colors duration-150 hover:bg-(--lg-row-hover) focus-visible:bg-(--lg-row-hover) aria-disabled:pointer-events-none aria-disabled:opacity-40',
                '[&_svg]:size-[1.15em] [&_svg]:shrink-0',
                S.item,
                classNames.item,
                item.className,
              )}
              style={{ color, ...item.style }}
            >
              {renderItem ? (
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
                </>
              )}
            </Tag>
          );
        })
      }
    </GlassPopover>
  );
});
