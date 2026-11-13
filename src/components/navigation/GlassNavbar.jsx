import { forwardRef, useEffect, useId, useRef } from 'react';
import { colorVars, splitGlassProps } from '../../context.js';
import { useControllable } from '../../hooks/useControllable.js';
import { cn } from '../../utils';
import { GlassSurface } from '../surfaces/GlassSurface';

const SIZES = {
  sm: { bar: 'h-12 px-3', gap: 'gap-3', brand: 'text-[15px]', link: 'h-8 px-3 text-[13px]', toggle: 'size-8' },
  md: { bar: 'h-14 px-4', gap: 'gap-4', brand: 'text-[17px]', link: 'h-9 px-3.5 text-[14px]', toggle: 'size-9' },
  lg: { bar: 'h-16 px-5', gap: 'gap-5', brand: 'text-[19px]', link: 'h-10 px-4 text-[15px]', toggle: 'size-10' },
};

export const NAVBAR_LABELS = { nav: 'Main', openMenu: 'Open menu', closeMenu: 'Close menu' };

const ICON_PROPS = { viewBox: '0 0 24 24', width: 20, height: 20, fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', 'aria-hidden': true };
const MENU_ICON = (
  <svg {...ICON_PROPS}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);
const CLOSE_ICON = (
  <svg {...ICON_PROPS}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

const LINK =
  'inline-flex cursor-pointer appearance-none items-center gap-2 border-0 bg-transparent font-[inherit] font-medium whitespace-nowrap text-inherit no-underline ' +
  'opacity-70 transition-[opacity,background-color] duration-200 hover:bg-(--lg-row-hover) hover:opacity-100 ' +
  'aria-[current=page]:bg-(--lg-active-fill) aria-[current=page]:text-[color:var(--lg-active-text,inherit)] aria-[current=page]:opacity-100 ' +
  'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-current ' +
  'disabled:pointer-events-none disabled:opacity-35 [&_svg]:size-[1.2em] [&_svg]:shrink-0';

/**
 * Site / app navigation bar: brand, links, actions. When the bar itself gets
 * narrow (not the viewport), the links fold into a menu behind a toggle button.
 * Floating (rounded, inset) or a flush full-width bar; can stick to the top.
 *
 * Link shape: { label, href?, onClick?, active?, icon?, disabled?,
 *               color?, background?, activeColor?, activeBackground?, className?, style? }
 *   color / background highlight one link all the time; activeColor / activeBackground only while it is active.
 *
 * @param {import('react').ReactNode} [brand] logo and/or name
 * @param {string} [brandHref] makes the brand a link
 * @param {object[]} [links]
 * @param {import('react').ReactNode} [actions] right-hand content, always visible (buttons, avatar, search)
 * @param {import('react').ReactNode} [menuFooter] bottom of the folded menu (e.g. full-width buttons)
 * @param {'start'|'center'|'end'} [align='start'] where the links sit
 * @param {'floating'|'bar'} [appearance='floating'] bar = full width, square corners, content centred to maxWidth
 * @param {boolean} [collapsed] force the menu (true) or the inline links (false). Default: automatic below 720px of bar width
 * @param {boolean} [menuOpen] / [defaultMenuOpen] / [onMenuOpenChange] folded menu state, controlled or not
 * @param {import('react').ElementType} [linkAs] component for links, e.g. a router Link/NavLink (gets `to` = href)
 * @param {boolean} [sticky=false]
 * @param {number|string} [top] sticky offset. Default 12 (floating) / 0 (bar)
 * @param {number|string} [maxWidth=1080]
 * @param {'sm'|'md'|'lg'} [size='md']
 * @param {import('react').ElementType} [as='header']
 * @param {object} [colors] { background, text, hover, active, activeText, divider, border }: the whole bar's colours
 * @param {Partial<typeof NAVBAR_LABELS>} [labels]
 * @param {{ bar?, inner?, brand?, links?, link?, actions?, toggle?, menu?, menuLink?, menuFooter? }} [classNames]
 * Plus every glass setting (radius defaults to 20 floating / 0 bar).
 */
export const GlassNavbar = forwardRef(function GlassNavbar(props, forwardedRef) {
  const [glass, rest] = splitGlassProps(props);
  const {
    brand,
    brandHref,
    links = [],
    actions,
    menuFooter,
    align = 'start',
    appearance = 'floating',
    collapsed,
    menuOpen,
    defaultMenuOpen = false,
    onMenuOpenChange,
    linkAs,
    sticky = false,
    top,
    maxWidth = 1080,
    size = 'md',
    as: Root = 'header',
    labels,
    classNames = {},
    className,
    style,
    onKeyDown,
    ...dom
  } = rest;

  const S = SIZES[size] ?? SIZES.md;
  const L = { ...NAVBAR_LABELS, ...labels };
  const floating = appearance !== 'bar';
  const radius = glass.radius ?? (floating ? 20 : 0);
  const menuId = useId();
  const root = useRef(null);
  const [open, setOpen] = useControllable(menuOpen, defaultMenuOpen, onMenuOpenChange);

  // Close the menu when pressing anywhere outside the navbar.
  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => {
      if (!root.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [open, setOpen]);

  const setRoot = (el) => {
    root.current = el;
    if (typeof forwardedRef === 'function') forwardedRef(el);
    else if (forwardedRef) forwardedRef.current = el;
  };

  const renderLink = (link, i, cls) => {
    const Component = link.href ? (linkAs ?? 'a') : 'button';
    return (
      <Component
        key={link.href ?? i}
        href={Component === 'a' ? link.href : undefined}
        to={Component !== 'a' && Component !== 'button' ? link.href : undefined}
        type={Component === 'button' ? 'button' : undefined}
        disabled={Component === 'button' ? link.disabled : undefined}
        aria-disabled={Component !== 'button' && link.disabled ? true : undefined}
        aria-current={link.active ? 'page' : undefined}
        onClick={(e) => {
          link.onClick?.(e);
          setOpen(false);
        }}
        className={cn(LINK, (link.color || link.background) && 'opacity-100', link.disabled && 'pointer-events-none opacity-35', cls, link.className)}
        style={{
          color: (link.active && link.activeColor) || link.color,
          background: link.active ? (link.activeBackground ?? link.background) : link.background,
          ...link.style,
        }}
      >
        {link.icon}
        {link.label}
      </Component>
    );
  };

  const BrandTag = brandHref ? (linkAs ?? 'a') : 'span';

  return (
    <Root
      ref={setRoot}
      data-collapsed={collapsed === undefined ? undefined : String(collapsed)}
      className={cn('lg-nav relative w-full text-(--lg-text)', floating && 'mx-auto', sticky && 'sticky z-40', className)}
      style={{ ...colorVars(glass.colors), maxWidth: floating ? maxWidth : undefined, top: sticky ? (top ?? (floating ? 12 : 0)) : undefined, ...style }}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        if (e.key === 'Escape') setOpen(false);
      }}
      {...dom}
    >
      <GlassSurface {...glass} radius={radius} className={cn('flex items-center', S.bar, classNames.bar)} style={{ color: 'inherit' }}>
        <div className={cn('mx-auto flex w-full min-w-0 items-center', S.gap, classNames.inner)} style={{ maxWidth: floating ? undefined : maxWidth }}>
          <div className={cn('flex min-w-0 items-center', align === 'center' && 'flex-1', align === 'end' && 'mr-auto')}>
            {brand != null && (
              <BrandTag
                href={BrandTag === 'a' ? brandHref : undefined}
                to={BrandTag !== 'a' && BrandTag !== 'span' ? brandHref : undefined}
                className={cn('inline-flex min-w-0 items-center gap-2.5 truncate font-semibold tracking-tight text-inherit no-underline', S.brand, classNames.brand)}
              >
                {brand}
              </BrandTag>
            )}
          </div>

          {links.length > 0 && (
            <nav aria-label={L.nav} className={cn('lg-nav-desktop items-center gap-1', classNames.links)}>
              {links.map((link, i) => renderLink(link, i, cn('rounded-full', S.link, classNames.link)))}
            </nav>
          )}

          <div className={cn('flex shrink-0 items-center gap-2', align === 'center' && 'flex-1 justify-end', align === 'start' && 'ml-auto', classNames.actions)}>
            {actions}
            {links.length > 0 && (
              <button
                type="button"
                aria-label={open ? L.closeMenu : L.openMenu}
                aria-expanded={open}
                aria-controls={menuId}
                onClick={() => setOpen((o) => !o)}
                className={cn(
                  'lg-nav-toggle cursor-pointer appearance-none place-items-center rounded-full border-0 bg-transparent p-0 text-inherit',
                  'transition-colors duration-200 hover:bg-(--lg-row-hover) focus-visible:outline-2 focus-visible:outline-current',
                  S.toggle,
                  classNames.toggle,
                )}
              >
                {open ? CLOSE_ICON : MENU_ICON}
              </button>
            )}
          </div>
        </div>
      </GlassSurface>

      {/* A sibling of the bar, not a child: glass inside glass can't see the page behind it. */}
      {open && links.length > 0 && (
        <GlassSurface
          {...glass}
          id={menuId}
          radius={floating ? radius : 16}
          className={cn('lg-nav-menu lg-pop-in absolute top-full z-10 mt-2 flex flex-col gap-0.5 p-2', floating ? 'inset-x-0' : 'inset-x-2', classNames.menu)}
          style={{ color: 'inherit' }}
        >
          <nav aria-label={L.nav} className="flex flex-col gap-0.5">
            {links.map((link, i) => renderLink(link, i, cn('h-11 w-full rounded-[12px] px-3 text-[15px]', classNames.menuLink)))}
          </nav>
          {menuFooter && <div className={cn('mt-1.5 border-t border-(--lg-divider) px-1 pt-3 pb-1', classNames.menuFooter)}>{menuFooter}</div>}
        </GlassSurface>
      )}
    </Root>
  );
});
