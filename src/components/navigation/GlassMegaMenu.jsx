import { cloneElement, forwardRef, useEffect, useRef } from 'react';
import { splitGlassProps } from '../../context.js';
import { useControllable } from '../../hooks/useControllable.js';
import { cn } from '../../utils';
import { GlassPopover } from '../overlays/GlassPopover';

const CHEVRON = (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m6 9 6 6 6-6" />
  </svg>
);
const EXTERNAL = (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
  </svg>
);

const LINK_SELECTOR = '[data-mega-link]';
const OPEN_DELAY = 120;
const CLOSE_DELAY = 220;

/**
 * A large dropdown for site navigation (“Product ⌄” → columns of links with
 * headings, descriptions and icons, plus a footer row). Opens on hover with a
 * mouse, on click / tap, and with Enter, Space or ↓ from the keyboard (focus
 * moves to the first link; arrow keys move between links; Escape closes).
 * Use it on its own, or give a GlassNavbar link a `menu` and the navbar builds
 * one for you (and turns it into an expanding section in its phone menu).
 *
 * Column shape: { title?, items: [{ label, href?, onClick?, description?, icon?, badge?, external? }] }
 *   external: true adds an ↗ and opens the link in a new tab.
 *
 * @param {import('react').ReactNode} label the trigger text
 * @param {object[]} columns
 * @param {import('react').ReactNode} [footer] row under the columns (e.g. “Download apps”, “Log in”)
 * @param {boolean} [open] / [defaultOpen] / [onOpenChange] controlled or not
 * @param {boolean} [openOnHover=true] open while a mouse rests on the trigger
 * @param {string} [placement='bottom-start']
 * @param {number|string} [width] panel width (default: fits the columns, at most the viewport)
 * @param {import('react').ElementType} [linkAs] component for links with href (router Link gets `to`)
 * @param {(item, event) => void} [onSelect] any link picked
 * @param {import('react').ReactElement} [trigger] replace the default trigger button
 * @param {object} [colors] { background, text, muted, hover, divider }
 * @param {{ trigger?, panel?, columns?, column?, columnTitle?, item?, itemIcon?, itemLabel?, itemDescription?, footer? }} [classNames]
 * Plus every glass setting (panel; radius defaults to 20).
 */
export const GlassMegaMenu = forwardRef(function GlassMegaMenu(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const {
    label,
    columns = [],
    footer,
    open,
    defaultOpen = false,
    onOpenChange,
    openOnHover = true,
    placement = 'bottom-start',
    width,
    linkAs,
    onSelect,
    trigger,
    classNames = {},
    className,
    style,
    ...dom
  } = rest;

  const [isOpen, setOpen] = useControllable(open, defaultOpen, onOpenChange);
  const timer = useRef();
  const byKey = useRef(false); // opened from the keyboard: move focus into the panel
  const hoverAt = useRef(0); // when hover last opened it (a click right after shouldn't close it)
  const panelRef = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  const later = (fn, ms) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(fn, ms);
  };
  const hoverHandlers = openOnHover
    ? {
        onPointerEnter: (e) => {
          if (e.pointerType !== 'mouse') return;
          later(() => {
            if (!isOpen) hoverAt.current = Date.now();
            byKey.current = false;
            setOpen(true);
          }, isOpen ? 0 : OPEN_DELAY);
        },
        onPointerLeave: (e) => {
          if (e.pointerType !== 'mouse') return;
          later(() => setOpen(false), CLOSE_DELAY);
        },
      }
    : {};

  const focusLink = (which) => {
    const links = [...(panelRef.current?.querySelectorAll(LINK_SELECTOR) ?? [])];
    (which === 'last' ? links.at(-1) : links[0])?.focus();
  };

  const defaultTrigger = (
    <button
      type="button"
      className={cn(
        'inline-flex cursor-pointer appearance-none items-center gap-1 rounded-full border-0 bg-transparent px-3.5 py-2 font-[inherit] text-[14px] font-medium text-inherit opacity-80',
        'transition-[opacity,background-color] hover:bg-(--lg-row-hover) hover:opacity-100 aria-expanded:opacity-100 focus-visible:outline-2 focus-visible:outline-current',
        classNames.trigger,
      )}
    >
      {label}
      <span className={cn('flex transition-transform duration-200 [&_svg]:size-[0.95em]', isOpen && 'rotate-180')}>{CHEVRON}</span>
    </button>
  );

  const triggerEl = trigger ?? defaultTrigger;
  const wired = cloneElement(triggerEl, {
      ...hoverHandlers,
      onClick: (e) => {
        triggerEl.props.onClick?.(e);
        // Just opened by hovering: a click confirms it rather than closing it again.
        if (isOpen && Date.now() - hoverAt.current < 600) e.preventDefault();
        byKey.current = e.detail === 0;
      },
      onKeyDown: (e) => {
        triggerEl.props.onKeyDown?.(e);
        if (e.key === 'ArrowDown' || ((e.key === 'Enter' || e.key === ' ') && !isOpen)) {
          e.preventDefault();
          byKey.current = true;
          if (isOpen) focusLink('first');
          else setOpen(true);
        }
      },
  });

  const onPanelKeyDown = (e) => {
    const links = [...e.currentTarget.querySelectorAll(LINK_SELECTOR)];
    const i = links.indexOf(document.activeElement);
    const go = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: links.length - 1 }[e.key];
    if (go === undefined || !links.length) return;
    e.preventDefault();
    links[(go + links.length) % links.length].focus();
  };

  const renderItem = (item, key, close) => {
    const Tag = item.href ? (linkAs ?? 'a') : 'button';
    return (
      <Tag
        key={key}
        data-mega-link=""
        href={Tag === 'a' ? item.href : undefined}
        to={Tag !== 'a' && Tag !== 'button' ? item.href : undefined}
        type={Tag === 'button' ? 'button' : undefined}
        target={item.external && Tag === 'a' ? '_blank' : undefined}
        rel={item.external && Tag === 'a' ? 'noopener noreferrer' : undefined}
        onClick={(e) => {
          item.onClick?.(e);
          onSelect?.(item, e);
          close();
        }}
        className={cn(
          'group/item flex w-full cursor-pointer appearance-none items-start gap-3 rounded-[10px] border-0 bg-transparent px-2.5 py-2 text-left font-[inherit] text-inherit no-underline',
          'transition-colors hover:bg-(--lg-row-hover) focus-visible:bg-(--lg-row-hover) focus-visible:outline-none',
          classNames.item,
        )}
      >
        {item.icon != null && <span className={cn('mt-0.5 flex shrink-0 text-(--lg-muted) [&_svg]:size-[1.15em]', classNames.itemIcon)}>{item.icon}</span>}
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className={cn('flex items-center gap-2 text-[14px] font-medium', classNames.itemLabel)}>
            {item.label}
            {item.badge != null && <span className="rounded-full border border-(--lg-divider) px-1.5 text-[10.5px] font-medium text-(--lg-muted)">{item.badge}</span>}
            {item.external && <span className="ml-auto flex text-(--lg-muted) opacity-70 group-hover/item:opacity-100 [&_svg]:size-[0.95em]">{EXTERNAL}</span>}
          </span>
          {item.description != null && <span className={cn('text-[12.5px] leading-snug text-(--lg-muted)', classNames.itemDescription)}>{item.description}</span>}
        </span>
      </Tag>
    );
  };

  return (
    <GlassPopover
      ref={(el) => {
        panelRef.current = el;
        if (typeof ref === 'function') ref(el);
        else if (ref) ref.current = el;
      }}
      {...glass}
      radius={glass.radius ?? 20}
      trigger={wired}
      open={isOpen}
      onOpenChange={setOpen}
      placement={placement}
      offset={10}
      autoFocus={byKey.current}
      aria-label={typeof label === 'string' ? label : undefined}
      width={width}
      className={cn('flex flex-col p-0', classNames.panel, className)}
      style={style}
      onKeyDown={onPanelKeyDown}
      {...hoverHandlers}
      {...dom}
    >
      {({ close }) => (
        <>
          <div className={cn('flex flex-wrap divide-x divide-(--lg-divider) p-2', classNames.columns)}>
            {columns.map((col, c) => (
              <div key={col.title ?? c} className={cn('flex min-w-[200px] flex-1 flex-col gap-0.5 px-2 py-2', classNames.column)}>
                {col.title != null && <div className={cn('px-2.5 pb-1.5 text-[12px] font-medium text-(--lg-muted)', classNames.columnTitle)}>{col.title}</div>}
                {col.items.map((item, i) => renderItem(item, `${c}-${i}`, close))}
              </div>
            ))}
          </div>
          {footer != null && <div className={cn('flex flex-wrap items-center gap-3 border-t border-(--lg-divider) px-5 py-3 text-[13px]', classNames.footer)}>{footer}</div>}
        </>
      )}
    </GlassPopover>
  );
});
