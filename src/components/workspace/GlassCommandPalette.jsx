import { forwardRef, useEffect, useId, useMemo, useRef, useState } from 'react';
import { splitGlassProps } from '../../context.js';
import { useControllable } from '../../hooks/useControllable.js';
import { formatShortcut, isMac } from '../../lib/keys.js';
import { cn } from '../../utils';
import { GlassModal } from '../overlays/GlassModal';

export const COMMAND_PALETTE_LABELS = {
  title: 'Search',
  placeholder: 'Search chats and projects…',
  empty: 'No results',
  loading: 'Searching…',
  results: 'Results',
  move: 'to move',
  open: 'to open',
  close: 'to close',
};

const SEARCH = (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);

/** Default search: every word must appear in the label, description or keywords. */
const defaultFilter = (item, query) => {
  const hay = `${typeof item.label === 'string' ? item.label : ''} ${typeof item.description === 'string' ? item.description : ''} ${item.keywords ?? ''}`.toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((w) => hay.includes(w));
};

/**
 * A search window over the page (“Search chats”, a command menu). Opens
 * with ⌘K / Ctrl+K from anywhere (or `shortcut`), filters as you type,
 * groups results, and is driven by the keyboard: ↑ ↓ move, Enter opens,
 * Escape closes. Focus stays in the search box (a combobox with a listbox).
 * For server search, control `query` and pass the results in as they come.
 *
 * Section shape: { title?, items } — Item shape: { value, label, description?, icon?, meta?, shortcut?, keywords?, href?, onSelect?, disabled? }
 *   meta: right-hand text such as “2 days ago”. shortcut: e.g. 'mod+shift+o', shown as keys.
 *
 * @param {object[]} [sections] grouped items
 * @param {object[]} [items] one untitled group
 * @param {(item) => void} [onSelect] an item was picked (after its own onSelect); the window closes
 * @param {boolean} [open] / [defaultOpen] / [onOpenChange] controlled or not
 * @param {import('react').ReactElement} [trigger] e.g. a search button
 * @param {string|null} [shortcut='mod+k'] global shortcut that opens it; null for none
 * @param {string} [query] / [defaultQuery=''] / [onQueryChange] the search text, controlled or not
 * @param {(item, query) => boolean | false} [filter] custom matching; false = don't filter (results come from your server)
 * @param {boolean} [loading] show “Searching…”
 * @param {import('react').ReactNode} [empty] shown when nothing matches
 * @param {boolean | import('react').ReactNode} [footer=true] keyboard hints row, or your own content
 * @param {number|string} [maxHeight=380] results area height
 * @param {import('react').ElementType} [linkAs] for items with href (router Link gets `to`)
 * @param {object} [colors] { background, text, muted, hover (active row), divider, overlay }
 * @param {Partial<typeof COMMAND_PALETTE_LABELS>} [labels]
 * @param {{ panel?, input?, list?, group?, groupTitle?, item?, footer? }} [classNames]
 * ref → the <dialog>. Plus every glass setting (radius defaults to 22).
 */
export const GlassCommandPalette = forwardRef(function GlassCommandPalette(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const {
    sections,
    items,
    onSelect,
    open,
    defaultOpen = false,
    onOpenChange,
    trigger,
    shortcut = 'mod+k',
    query,
    defaultQuery = '',
    onQueryChange,
    filter = defaultFilter,
    loading = false,
    empty,
    footer = true,
    maxHeight = 380,
    linkAs,
    labels,
    classNames = {},
    className,
    ...dom
  } = rest;

  const L = { ...COMMAND_PALETTE_LABELS, ...labels };
  const id = useId();
  const [isOpen, setOpen] = useControllable(open, defaultOpen, onOpenChange);
  const [text, setText] = useControllable(query, defaultQuery, onQueryChange);
  const [active, setActive] = useState(0);
  const input = useRef(null);
  const list = useRef(null);

  // Global shortcut (⌘K / Ctrl+K by default).
  useEffect(() => {
    if (!shortcut) return undefined;
    const parts = shortcut.toLowerCase().split('+');
    const key = parts.at(-1);
    const mod = parts.includes('mod');
    const shift = parts.includes('shift');
    const onKey = (e) => {
      if (e.key.toLowerCase() !== key || e.shiftKey !== shift) return;
      if (mod && !(isMac() ? e.metaKey : e.ctrlKey)) return;
      e.preventDefault();
      setOpen((v) => !v);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [shortcut, setOpen]);

  // Fresh search each time it opens; focus the box.
  useEffect(() => {
    if (!isOpen) return;
    if (query === undefined) setText('');
    setActive(0);
    requestAnimationFrame(() => input.current?.focus());
  }, [isOpen]); // eslint-disable-line react-hooks/exhaustive-deps

  const groups = useMemo(() => {
    const all = sections ?? (items ? [{ items }] : []);
    const q = text.trim();
    if (!q || filter === false) return all.filter((g) => g.items.length);
    return all.map((g) => ({ ...g, items: g.items.filter((it) => filter(it, q)) })).filter((g) => g.items.length);
  }, [sections, items, text, filter]);
  const flat = groups.flatMap((g) => g.items);
  const enabled = flat.filter((it) => !it.disabled);
  const current = enabled[Math.min(active, enabled.length - 1)];
  const optionId = (item) => `${id}-opt-${flat.indexOf(item)}`;

  useEffect(() => setActive(0), [text]);
  useEffect(() => {
    if (current) list.current?.querySelector(`#${CSS.escape(optionId(current))}`)?.scrollIntoView({ block: 'nearest' });
  }); // keep the active row in view

  const pick = (item, e) => {
    if (!item || item.disabled) return;
    item.onSelect?.(item, e);
    onSelect?.(item, e);
    setOpen(false);
  };

  const onKeyDown = (e) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (step !== undefined) {
      e.preventDefault();
      setActive((a) => (Math.min(a, enabled.length - 1) + step + enabled.length) % Math.max(1, enabled.length));
    } else if (e.key === 'Enter' && current) {
      e.preventDefault();
      if (current.href) list.current?.querySelector(`#${CSS.escape(optionId(current))}`)?.click();
      else pick(current, e);
    }
  };

  const kbd = (k) => <kbd className="rounded-[5px] border border-(--lg-solid-border) bg-(--lg-field) px-1.5 py-px font-sans text-[11px]">{k}</kbd>;

  return (
    <GlassModal
      ref={ref}
      {...glass}
      radius={glass.radius ?? 22}
      open={isOpen}
      onOpenChange={setOpen}
      trigger={trigger}
      title={L.title}
      placement="top"
      width={600}
      closeButton={false}
      classNames={{ header: 'sr-only', body: 'mx-0! px-0! overflow-hidden' }}
      className={cn('gap-0! p-0!', classNames.panel, className)}
      {...dom}
    >
      <div className="flex flex-col">
        <div className="flex items-center gap-3 border-b border-(--lg-divider) px-4">
          <span className="flex shrink-0 text-(--lg-muted) [&_svg]:size-[18px]">{SEARCH}</span>
          <input
            ref={input}
            role="combobox"
            aria-expanded="true"
            aria-controls={`${id}-list`}
            aria-activedescendant={current ? optionId(current) : undefined}
            aria-autocomplete="list"
            aria-label={L.placeholder}
            placeholder={L.placeholder}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={onKeyDown}
            className={cn('lg-input h-14 min-w-0 flex-1 border-0 bg-transparent p-0 font-[inherit] text-[16px] text-inherit outline-none placeholder:text-(--lg-muted)', classNames.input)}
          />
          {shortcut && <span className="shrink-0 text-[12px] text-(--lg-muted)">{kbd('esc')}</span>}
        </div>

        <div ref={list} id={`${id}-list`} role="listbox" aria-label={L.results} className={cn('overflow-y-auto p-2', classNames.list)} style={{ maxHeight }}>
          {loading && <div className="px-3 py-6 text-center text-[13px] text-(--lg-muted)">{L.loading}</div>}
          {!loading && flat.length === 0 && <div className="px-3 py-8 text-center text-[13px] text-(--lg-muted)">{empty ?? L.empty}</div>}
          {!loading &&
            groups.map((g, gi) => (
              <div key={g.title ?? gi} role="group" aria-label={typeof g.title === 'string' ? g.title : undefined} className={cn('flex flex-col gap-0.5 pb-1', classNames.group)}>
                {g.title != null && <div className={cn('px-3 pt-2 pb-1 text-[12px] font-medium text-(--lg-muted)', classNames.groupTitle)}>{g.title}</div>}
                {g.items.map((item) => {
                  const isActive = item === current;
                  const Tag = item.href ? (linkAs ?? 'a') : 'div';
                  return (
                    <Tag
                      key={item.value ?? optionId(item)}
                      id={optionId(item)}
                      role="option"
                      aria-selected={isActive}
                      aria-disabled={item.disabled || undefined}
                      href={Tag === 'a' ? item.href : undefined}
                      to={Tag !== 'a' && Tag !== 'div' ? item.href : undefined}
                      tabIndex={-1}
                      onPointerMove={() => !item.disabled && setActive(enabled.indexOf(item))}
                      onClick={(e) => pick(item, e)}
                      className={cn(
                        'flex cursor-pointer items-center gap-3 rounded-[12px] px-3 py-2.5 text-inherit no-underline aria-disabled:pointer-events-none aria-disabled:opacity-40',
                        isActive && 'bg-(--lg-row-hover)',
                        classNames.item,
                      )}
                    >
                      {item.icon != null && <span className="flex shrink-0 text-(--lg-muted) [&_svg]:size-[1.15em]">{item.icon}</span>}
                      <span className="flex min-w-0 flex-1 flex-col">
                        <span className="truncate text-[14px]">{item.label}</span>
                        {item.description != null && <span className="truncate text-[12.5px] text-(--lg-muted)">{item.description}</span>}
                      </span>
                      {item.meta != null && <span className="shrink-0 text-[12px] text-(--lg-muted)">{item.meta}</span>}
                      {item.shortcut && <span className="flex shrink-0 gap-1">{formatShortcut(item.shortcut).map((k, i) => <span key={i}>{kbd(k)}</span>)}</span>}
                    </Tag>
                  );
                })}
              </div>
            ))}
        </div>

        {footer &&
          (footer === true ? (
            <div className={cn('flex items-center gap-4 border-t border-(--lg-divider) px-4 py-2.5 text-[12px] text-(--lg-muted)', classNames.footer)}>
              <span className="flex items-center gap-1.5">
                {kbd('↑')}
                {kbd('↓')} {L.move}
              </span>
              <span className="flex items-center gap-1.5">
                {kbd('↵')} {L.open}
              </span>
              <span className="flex items-center gap-1.5">
                {kbd('esc')} {L.close}
              </span>
            </div>
          ) : (
            <div className={cn('border-t border-(--lg-divider) px-4 py-2.5', classNames.footer)}>{footer}</div>
          ))}
      </div>
    </GlassModal>
  );
});
