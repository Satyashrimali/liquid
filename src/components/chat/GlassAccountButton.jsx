import { forwardRef } from 'react';
import { splitGlassProps } from '../../context.js';
import { cn } from '../../utils';
import { GlassAvatar } from '../data-display/GlassAvatar';
import { GlassMenu } from '../overlays/GlassMenu';

const CHEVRONS = (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m8 9 4-4 4 4M8 15l4 4 4-4" />
  </svg>
);

const SIZES = {
  sm: { row: 'gap-2.5 p-1.5 text-[13px] rounded-[10px]', avatar: 'xs', sub: 'text-[11.5px]' },
  md: { row: 'gap-3 p-2 text-[14px] rounded-[12px]', avatar: 'sm', sub: 'text-[12px]' },
  lg: { row: 'gap-3 p-2.5 text-[15px] rounded-[14px]', avatar: 'md', sub: 'text-[13px]' },
};

/**
 * The signed-in user at the bottom of an app sidebar: avatar, name and a
 * second line (plan, email or workspace). Opens an account menu (settings,
 * language ›, help, log out…) when `menu` is given, upwards by default.
 * Shrinks to just the avatar with `collapsed`.
 *
 * @param {string} name
 * @param {import('react').ReactNode} [subtitle] e.g. 'Pro plan' or an email
 * @param {string} [src] avatar photo URL (falls back to initials)
 * @param {object} [avatar] extra GlassAvatar props, e.g. { status: 'online' }
 * @param {object[]} [menu] GlassMenu items (submenus allowed). Without it the row is a plain button.
 * @param {import('react').ReactNode} [menuHeader] small muted line at the top of the menu, e.g. the email
 * @param {(item, event) => void} [onSelect] called for every menu item picked
 * @param {string} [placement='top-start'] where the menu opens
 * @param {number|string} [menuWidth] width of the menu (default: the button's width, at least 240)
 * @param {import('react').ReactNode} [trailing] extra content at the right end (default: an up/down chevron)
 * @param {boolean} [collapsed] avatar only, for a collapsed sidebar rail
 * @param {'sm'|'md'|'lg'} [size='md']
 * @param {(e) => void} [onClick] when there is no menu
 * @param {object} [colors] { text, muted, hover }
 * @param {{ root?, avatar?, name?, subtitle?, trailing?, menu? }} [classNames]
 * Plus every glass setting (applied to the menu; the row itself is not glass so it sits inside a glass sidebar).
 */
export const GlassAccountButton = forwardRef(function GlassAccountButton(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const {
    name,
    subtitle,
    src,
    avatar,
    menu,
    menuHeader,
    onSelect,
    placement = 'top-start',
    menuWidth,
    trailing,
    collapsed = false,
    size = 'md',
    onClick,
    classNames = {},
    className,
    style,
    ...dom
  } = rest;

  const S = SIZES[size] ?? SIZES.md;

  const button = (
    <button
      ref={menu ? undefined : ref}
      type="button"
      aria-label={collapsed ? name : undefined}
      title={collapsed ? name : undefined}
      onClick={menu ? undefined : onClick}
      className={cn(
        'flex w-full min-w-0 cursor-pointer appearance-none items-center border-0 bg-transparent text-left font-[inherit] text-(--lg-text) transition-colors duration-150',
        'hover:bg-(--lg-row-hover) aria-expanded:bg-(--lg-row-hover) focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-current',
        S.row,
        collapsed && 'w-auto justify-center',
        classNames.root,
        className,
      )}
      style={style}
      {...dom}
    >
      <GlassAvatar name={name} src={src} size={S.avatar} {...avatar} className={cn('shrink-0', classNames.avatar, avatar?.className)} />
      {!collapsed && (
        <>
          <span className="flex min-w-0 flex-1 flex-col leading-tight">
            <span className={cn('truncate font-medium', classNames.name)}>{name}</span>
            {subtitle != null && <span className={cn('truncate text-(--lg-muted)', S.sub, classNames.subtitle)}>{subtitle}</span>}
          </span>
          <span className={cn('flex shrink-0 items-center gap-1 text-(--lg-muted) [&_svg]:size-[1.1em]', classNames.trailing)}>{trailing ?? (menu ? CHEVRONS : null)}</span>
        </>
      )}
    </button>
  );

  if (!menu) return button;

  const items = menuHeader != null ? [{ type: 'label', label: menuHeader }, ...menu] : menu;
  return (
    <GlassMenu
      ref={ref}
      {...glass}
      items={items}
      onSelect={onSelect}
      placement={placement}
      matchWidth={!collapsed && menuWidth == null}
      width={menuWidth ?? (collapsed ? 260 : undefined)}
      className={cn('min-w-60', classNames.menu)}
      trigger={button}
    />
  );
});
