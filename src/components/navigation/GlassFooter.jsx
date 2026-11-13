import { forwardRef } from 'react';
import { splitGlassProps } from '../../context.js';
import { cn } from '../../utils';
import { SurfaceOrDiv } from '../shared/SurfaceOrDiv';

export const FOOTER_LABELS = { nav: 'Footer', social: 'Social links' };

const EXTERNAL = (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

/**
 * The big footer of a marketing site: brand (logo, a line of text, maybe a
 * small form), link columns with headings (a column can stack several
 * groups), social icons, a language picker or other controls, and the fine
 * print. Columns flow into as many as fit, so it works on phones without
 * breakpoints.
 *
 * Column shape: { title?, links } or { groups: [{ title?, links }] } (several groups stacked in one column)
 * Link shape: { label, href?, onClick?, external?, badge? }
 * Social shape: { label, icon, href }
 *
 * @param {import('react').ReactNode} [brand] logo / name
 * @param {import('react').ReactNode} [description] a line under the brand
 * @param {import('react').ReactNode} [brandExtra] more under the brand (a newsletter field, a mini chat box…)
 * @param {object[]} [columns]
 * @param {object[]} [social] icon links in the bottom row
 * @param {import('react').ReactNode} [actions] right side of the bottom row (language picker, theme switch)
 * @param {import('react').ReactNode} [legal] fine print (© year, company)
 * @param {number} [columnMinWidth=150] columns are at least this wide before wrapping
 * @param {number|string} [maxWidth=1200]
 * @param {boolean} [surface=false] on a glass surface (default: transparent, on the page)
 * @param {import('react').ElementType} [linkAs] for links with href, e.g. a router Link (gets `to`)
 * @param {object} [colors] { background, text, muted, divider }
 * @param {Partial<typeof FOOTER_LABELS>} [labels]
 * @param {{ root?, inner?, brand?, columns?, column?, title?, link?, bottom?, social?, legal? }} [classNames]
 * Plus every glass setting (for `surface`; radius defaults to 28).
 */
export const GlassFooter = forwardRef(function GlassFooter(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const {
    brand,
    description,
    brandExtra,
    columns = [],
    social = [],
    actions,
    legal,
    columnMinWidth = 150,
    maxWidth = 1200,
    surface = false,
    linkAs,
    labels,
    classNames = {},
    className,
    style,
    ...dom
  } = rest;
  const L = { ...FOOTER_LABELS, ...labels };

  const link = (l, key) => {
    const Tag = l.href ? (linkAs ?? 'a') : l.onClick ? 'button' : 'span';
    return (
      <li key={key}>
        <Tag
          href={Tag === 'a' ? l.href : undefined}
          to={Tag !== 'a' && Tag !== 'button' && Tag !== 'span' ? l.href : undefined}
          type={Tag === 'button' ? 'button' : undefined}
          onClick={l.onClick}
          target={l.external && Tag === 'a' ? '_blank' : undefined}
          rel={l.external && Tag === 'a' ? 'noopener noreferrer' : undefined}
          className={cn(
            'inline-flex cursor-pointer appearance-none items-center gap-1 border-0 bg-transparent p-0 py-1 text-left font-[inherit] text-[13px] text-inherit no-underline opacity-80',
            'transition-opacity hover:opacity-100 hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-current',
            classNames.link,
          )}
        >
          {l.label}
          {l.external && <span className="flex opacity-60 [&_svg]:size-[0.85em]">{EXTERNAL}</span>}
          {l.badge != null && <span className="ml-1 rounded-[5px] border border-(--lg-divider) px-1 text-[10px] text-(--lg-muted)">{l.badge}</span>}
        </Tag>
      </li>
    );
  };

  const group = (g, key) => (
    <div key={key} className="flex flex-col gap-1.5">
      {g.title != null && <h3 className={cn('m-0 mb-1 text-[12px] font-medium text-(--lg-muted)', classNames.title)}>{g.title}</h3>}
      <ul className="m-0 flex list-none flex-col p-0">{g.links.map((l, i) => link(l, i))}</ul>
    </div>
  );

  return (
    <SurfaceOrDiv
      ref={ref}
      as="footer"
      surface={surface}
      {...glass}
      radius={glass.radius ?? 28}
      className={cn('w-full text-(--lg-text)', classNames.root, className)}
      style={style}
      {...dom}
    >
      <div className={cn('mx-auto flex flex-col gap-10 px-6 py-12', classNames.inner)} style={{ maxWidth }}>
        <div className="flex flex-wrap gap-x-16 gap-y-10">
          {(brand != null || description != null || brandExtra != null) && (
            <div className={cn('flex max-w-xs min-w-[220px] flex-col gap-4', classNames.brand)}>
              {brand != null && <div className="flex items-center gap-2.5 text-[20px] font-semibold tracking-tight">{brand}</div>}
              {description != null && <p className="m-0 text-[13px] leading-relaxed text-(--lg-muted)">{description}</p>}
              {brandExtra}
            </div>
          )}
          {columns.length > 0 && (
            <nav aria-label={L.nav} className={cn('grid min-w-0 flex-1 gap-x-8 gap-y-8', classNames.columns)} style={{ gridTemplateColumns: `repeat(auto-fit, minmax(min(${columnMinWidth}px, 100%), 1fr))` }}>
              {columns.map((col, c) => (
                <div key={c} className={cn('flex flex-col gap-6', classNames.column)}>
                  {(col.groups ?? [col]).map((g, i) => group(g, i))}
                </div>
              ))}
            </nav>
          )}
        </div>

        {(social.length > 0 || actions != null || legal != null) && (
          <div className={cn('flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-(--lg-divider) pt-6', classNames.bottom)}>
            {legal != null && <div className={cn('text-[12px] text-(--lg-muted)', classNames.legal)}>{legal}</div>}
            {social.length > 0 && (
              <ul aria-label={L.social} className={cn('m-0 flex list-none items-center gap-1 p-0', classNames.social)}>
                {social.map((s, i) => (
                  <li key={i}>
                    <a
                      href={s.href}
                      aria-label={s.label}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="grid size-9 place-items-center rounded-full text-inherit opacity-70 transition-[opacity,background-color] hover:bg-(--lg-row-hover) hover:opacity-100 focus-visible:outline-2 focus-visible:outline-current [&_svg]:size-[18px]"
                    >
                      {s.icon}
                    </a>
                  </li>
                ))}
              </ul>
            )}
            {actions != null && <div className="ml-auto flex items-center gap-2">{actions}</div>}
          </div>
        )}
      </div>
    </SurfaceOrDiv>
  );
});
