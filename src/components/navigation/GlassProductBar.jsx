import { forwardRef } from 'react';
import { cn } from '../../utils';
import { GlassButton } from '../actions/GlassButton';
import { GlassSurface } from '../surfaces/GlassSurface';

const SIZES = {
  sm: { bar: 'h-12 px-4 gap-4', title: 'text-[17px]', button: 'sm' },
  md: { bar: 'h-14 px-5 gap-6', title: 'text-[21px]', button: 'sm' },
  lg: { bar: 'h-16 px-6 gap-8', title: 'text-2xl', button: 'md' },
};

/**
 * Floating glass bar for a product or section page: a title, optional links,
 * and a secondary + primary action (e.g. Explore / Buy). Can stick to the top
 * while the page scrolls.
 *
 * @param {import('react').ReactNode} title
 * @param {import('react').ReactNode} [subtitle] small text after the title (price, tagline)
 * @param {{ label, href?, onClick?, active? }[]} [links]
 * @param {{ label, href?, onClick? }} [primaryAction] tinted with the accent
 * @param {{ label, href?, onClick? }} [secondaryAction]
 * @param {import('react').ReactNode} [actions] your own right-hand content (replaces the two actions)
 * @param {import('react').ElementType} [linkAs] component for links, e.g. a router Link (gets `to` = href)
 * @param {boolean} [sticky=false]
 * @param {number|string} [top=12] sticky offset
 * @param {number|string} [maxWidth=980]
 * @param {'sm'|'md'|'lg'} [size='md']
 * @param {{ title?, subtitle?, links?, link?, actions? }} [classNames]
 * Plus every glass setting (radius defaults to 20).
 */
export const GlassProductBar = forwardRef(function GlassProductBar(
  {
    title,
    subtitle,
    links = [],
    primaryAction,
    secondaryAction,
    actions,
    linkAs,
    sticky = false,
    top = 12,
    maxWidth = 980,
    size = 'md',
    as = 'nav',
    radius = 20,
    classNames = {},
    className,
    style,
    ...rest
  },
  ref,
) {
  const S = SIZES[size] ?? SIZES.md;
  const LinkComponent = linkAs ?? 'a';
  const actionButton = (action, prominent) =>
    action ? (
      <GlassButton
        size={S.button}
        prominent={prominent}
        variant={prominent ? undefined : 'clear'}
        href={linkAs ? undefined : action.href}
        as={linkAs && action.href ? linkAs : undefined}
        to={linkAs && action.href ? action.href : undefined}
        onClick={action.onClick}
        thickness={10}
        refraction={35}
        material={rest.material}
      >
        {action.label}
      </GlassButton>
    ) : null;

  return (
    <GlassSurface
      ref={ref}
      as={as}
      radius={radius}
      className={cn('mx-auto flex w-full items-center', S.bar, sticky && 'sticky z-30', className)}
      style={{ maxWidth, top: sticky ? top : undefined, ...style }}
      {...rest}
    >
      <div className="flex min-w-0 items-baseline gap-3">
        <span className={cn('truncate font-semibold tracking-tight', S.title, classNames.title)}>{title}</span>
        {subtitle && <span className={cn('lg-bar-subtitle truncate text-[13px] text-(--lg-muted)', classNames.subtitle)}>{subtitle}</span>}
      </div>

      {links.length > 0 && (
        <ul className={cn('lg-bar-links m-0 ml-auto list-none items-center gap-5 p-0', classNames.links)}>
          {links.map((link) => (
            <li key={link.label}>
              <LinkComponent
                href={linkAs ? undefined : link.href}
                to={linkAs ? link.href : undefined}
                onClick={link.onClick}
                aria-current={link.active ? 'page' : undefined}
                className={cn(
                  'text-[13px] text-(--lg-muted) no-underline transition-colors hover:text-(--lg-text) aria-[current=page]:text-(--lg-text)',
                  classNames.link,
                )}
              >
                {link.label}
              </LinkComponent>
            </li>
          ))}
        </ul>
      )}

      <div className={cn('flex shrink-0 items-center gap-2.5', links.length === 0 && 'ml-auto', classNames.actions)}>
        {actions ?? (
          <>
            {actionButton(secondaryAction, false)}
            {actionButton(primaryAction, true)}
          </>
        )}
      </div>
    </GlassSurface>
  );
});
