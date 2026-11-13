import { forwardRef, useState } from 'react';
import { colorVars, splitGlassProps } from '../../context.js';
import { cn } from '../../utils';

export const BREADCRUMB_LABELS = { nav: 'Breadcrumb', more: 'Show hidden pages' };

const CHEVRON = (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m9 6 6 6-6 6" />
  </svg>
);

const SIZES = { sm: 'text-[12px] gap-1.5', md: 'text-[13px] gap-2', lg: 'text-[15px] gap-2.5' };

/**
 * Where the current page sits in the site: “Product / Artifacts”. Earlier
 * pages are links; the last one is the current page (aria-current="page").
 * Long trails fold their middle into “…”, which expands when pressed.
 *
 * Item shape: { label, href?, onClick?, icon? }
 *
 * @param {object[]} items from the top level down to the current page
 * @param {'slash'|'chevron'|import('react').ReactNode} [separator='slash']
 * @param {number} [maxItems] fold the middle when there are more (keeps the first and the last `maxItems - 1`)
 * @param {import('react').ElementType} [linkAs] component for items with href, e.g. a router Link (gets `to`)
 * @param {'sm'|'md'|'lg'} [size='md']
 * @param {object} [colors] { text, muted }
 * @param {Partial<typeof BREADCRUMB_LABELS>} [labels]
 * @param {{ root?, list?, item?, link?, current?, separator?, more? }} [classNames]
 */
export const GlassBreadcrumb = forwardRef(function GlassBreadcrumb(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const { items = [], separator = 'slash', maxItems, linkAs, size = 'md', labels, classNames = {}, className, style, ...dom } = rest;
  const L = { ...BREADCRUMB_LABELS, ...labels };
  const [expanded, setExpanded] = useState(false);

  const fold = maxItems != null && !expanded && items.length > maxItems && maxItems >= 2;
  const shown = fold ? [items[0], { more: true }, ...items.slice(items.length - (maxItems - 1))] : items;
  const sep =
    separator === 'slash' ? (
      <span aria-hidden="true">/</span>
    ) : separator === 'chevron' ? (
      <span aria-hidden="true" className="flex [&_svg]:size-[1em]">
        {CHEVRON}
      </span>
    ) : (
      <span aria-hidden="true">{separator}</span>
    );

  return (
    <nav ref={ref} aria-label={L.nav} className={cn('min-w-0 text-(--lg-text)', classNames.root, className)} style={{ ...colorVars(glass.colors), ...style }} {...dom}>
      <ol className={cn('m-0 flex list-none flex-wrap items-center p-0 text-(--lg-muted)', SIZES[size] ?? SIZES.md, classNames.list)}>
        {shown.map((item, i) => {
          const last = i === shown.length - 1;
          const content = (
            <>
              {item.icon != null && <span className="flex [&_svg]:size-[1.1em]">{item.icon}</span>}
              {item.label}
            </>
          );
          let node;
          if (item.more)
            node = (
              <button
                type="button"
                aria-label={L.more}
                onClick={() => setExpanded(true)}
                className={cn('cursor-pointer appearance-none rounded-[6px] border-0 bg-transparent px-1 font-[inherit] text-inherit hover:bg-(--lg-row-hover) hover:text-(--lg-text) focus-visible:outline-2 focus-visible:outline-current', classNames.more)}
              >
                …
              </button>
            );
          else if (last)
            node = (
              <span aria-current="page" className={cn('inline-flex items-center gap-1.5 font-medium text-(--lg-text)', classNames.current)}>
                {content}
              </span>
            );
          else {
            const Tag = item.href ? (linkAs ?? 'a') : item.onClick ? 'button' : 'span';
            node = (
              <Tag
                href={Tag === 'a' ? item.href : undefined}
                to={Tag !== 'a' && Tag !== 'button' && Tag !== 'span' ? item.href : undefined}
                type={Tag === 'button' ? 'button' : undefined}
                onClick={item.onClick}
                className={cn(
                  'inline-flex items-center gap-1.5 text-inherit no-underline',
                  Tag !== 'span' && 'cursor-pointer appearance-none rounded-[6px] border-0 bg-transparent p-0 font-[inherit] transition-colors hover:text-(--lg-text) focus-visible:outline-2 focus-visible:outline-current',
                  classNames.link,
                )}
              >
                {content}
              </Tag>
            );
          }
          return (
            <li key={i} className={cn('inline-flex min-w-0 items-center', SIZES[size]?.split(' ').find((c) => c.startsWith('gap')), classNames.item)}>
              {node}
              {!last && <span className={cn('opacity-60', classNames.separator)}>{sep}</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
});
