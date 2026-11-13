import { forwardRef, useEffect, useState } from 'react';
import { colorVars, splitGlassProps } from '../../context.js';
import { useControllable } from '../../hooks/useControllable.js';
import { useElementWidth } from '../../hooks/useElementWidth.js';
import { cn } from '../../utils';
import { GlassSearchField } from '../inputs/GlassSearchField';
import { GlassSidebar } from '../navigation/GlassSidebar';

export const SETTINGS_LABELS = { title: 'Settings', search: 'Search settings', back: 'Back', noResults: 'No matching settings', nav: 'Settings sections' };

const BACK = (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m15 6-6 6 6 6" />
  </svg>
);

/**
 * A settings page: sections listed on the left (grouped, with icons and an
 * optional search box), the picked section's settings on the right under its
 * title. When the layout itself is narrower than `breakpoint` (a phone, or a
 * small modal), it becomes a list you tap into, with a back button.
 *
 * Section group shape: { title?, items: [{ value, label, icon?, badge?, keywords? }] }
 *   keywords: extra words the search matches (e.g. 'dark mode theme' for Appearance).
 *
 * @param {object[]} sections
 * @param {string} [value] / [defaultValue] / [onChange] open section, controlled or not
 * @param {import('react').ReactNode | ((value: string) => import('react').ReactNode)} children the open section's content
 * @param {import('react').ReactNode} [title='Settings'] above the list
 * @param {boolean} [search=false] search box that filters the list
 * @param {import('react').ReactNode | false} [heading] title over the content (default: the open section's label; false hides it)
 * @param {import('react').ReactNode} [headerActions] on the right of the heading
 * @param {number} [navWidth=240]
 * @param {number|string} [contentWidth=720] max width of the content column
 * @param {number} [breakpoint=640] px width of the layout below which it becomes list → detail
 * @param {number|string} [height='100%']
 * @param {object} [colors] { text, muted, hover, active, activeText, divider }
 * @param {Partial<typeof SETTINGS_LABELS>} [labels]
 * @param {{ root?, nav?, navHeader?, search?, content?, heading?, back? }} [classNames]
 * Plus every glass setting (applied to the section list).
 */
export const GlassSettingsLayout = forwardRef(function GlassSettingsLayout(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const {
    sections = [],
    value,
    defaultValue,
    onChange,
    children,
    title,
    search = false,
    heading,
    headerActions,
    navWidth = 240,
    contentWidth = 720,
    breakpoint = 640,
    height = '100%',
    labels,
    classNames = {},
    className,
    style,
    ...dom
  } = rest;

  const L = { ...SETTINGS_LABELS, ...labels };
  const all = sections.flatMap((s) => s.items);
  const [active, setActive] = useControllable(value, defaultValue ?? all[0]?.value ?? null, onChange);
  const [query, setQuery] = useState('');
  const [detail, setDetail] = useState(false); // narrow layout: showing a section
  const [measure, width] = useElementWidth();
  const narrow = width != null && width < breakpoint;
  // Becoming narrow (rotation, a resized window) starts from the list, like opening it on a phone.
  useEffect(() => {
    if (narrow) setDetail(false);
  }, [narrow]);

  const setRefs = (el) => {
    measure(el);
    if (typeof ref === 'function') ref(el);
    else if (ref) ref.current = el;
  };

  const q = query.trim().toLowerCase();
  const filtered = q
    ? sections
        .map((s) => ({ ...s, items: s.items.filter((it) => `${typeof it.label === 'string' ? it.label : ''} ${it.keywords ?? ''}`.toLowerCase().includes(q)) }))
        .filter((s) => s.items.length)
    : sections;

  const current = all.find((it) => it.value === active);
  const pick = (v) => {
    setActive(v);
    setDetail(true);
  };

  const nav = (
    <GlassSidebar
      {...glass}
      radius={glass.radius ?? 20}
      width={narrow ? '100%' : navWidth}
      height="100%"
      size="sm"
      labels={{ nav: L.nav }}
      sections={filtered.map((s) => ({
        title: s.title,
        items: s.items.map((it) => ({ ...it, onClick: () => pick(it.value) })),
      }))}
      value={narrow ? null : active}
      header={
        <div className={cn('flex w-full min-w-0 flex-col gap-3', classNames.navHeader)}>
          <span className="text-[17px]">{title ?? L.title}</span>
          {search && (
            <GlassSearchField
              material="solid"
              size="sm"
              value={query}
              onChange={(v) => setQuery(v)}
              placeholder={L.search}
              aria-label={L.search}
              className={cn('font-normal', classNames.search)}
            />
          )}
        </div>
      }
      className={cn(narrow && 'max-w-none', classNames.nav)}
    >
      {filtered.length === 0 && <p className="m-0 px-3 py-2 text-[13px] font-normal text-(--lg-muted)">{L.noResults}</p>}
    </GlassSidebar>
  );

  const body = typeof children === 'function' ? children(active) : children;
  const content = (
    <div className={cn('min-h-0 min-w-0 flex-1 overflow-y-auto', classNames.content)}>
      <div className="mx-auto flex w-full flex-col gap-6 px-6 py-6" style={{ maxWidth: contentWidth }}>
        {(narrow || heading !== false) && (
          <div className="flex items-center gap-2">
            {narrow && (
              <button
                type="button"
                onClick={() => setDetail(false)}
                aria-label={L.back}
                className={cn(
                  '-ml-2 grid size-9 shrink-0 cursor-pointer appearance-none place-items-center rounded-full border-0 bg-transparent p-0 text-inherit hover:bg-(--lg-row-hover) focus-visible:outline-2 focus-visible:outline-current [&_svg]:size-5',
                  classNames.back,
                )}
              >
                {BACK}
              </button>
            )}
            {heading !== false && <h2 className={cn('m-0 flex-1 text-[22px] leading-tight font-semibold tracking-tight', classNames.heading)}>{heading ?? current?.label}</h2>}
            {headerActions}
          </div>
        )}
        {body}
      </div>
    </div>
  );

  return (
    <div
      ref={setRefs}
      className={cn('flex min-h-0 w-full gap-3 text-(--lg-text)', classNames.root, className)}
      style={{ height, ...colorVars(glass.colors), ...style }}
      {...dom}
    >
      {narrow ? (detail ? content : nav) : (
        <>
          {nav}
          {content}
        </>
      )}
    </div>
  );
});
