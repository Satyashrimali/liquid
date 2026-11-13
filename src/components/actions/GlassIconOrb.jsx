import { forwardRef } from 'react';
import { colorVars, splitGlassProps } from '../../context.js';
import { useLiquidGlass } from '../../hooks/useLiquidGlass';
import { cn } from '../../utils';

export const ORB_SIZES = { xs: 28, sm: 36, md: 48, lg: 60, xl: 76 };

/**
 * Round glass button with an icon, and an optional label under it — like the
 * floating photo-edit tools or a media pause button. Swells under the pointer
 * and springs back.
 *
 * @param {import('react').ReactNode} icon any icon (lucide, heroicons, your SVG)
 * @param {import('react').ReactNode} [label] text under (or beside) the orb
 * @param {'below'|'right'|'hidden'} [labelPosition='below'] 'hidden' keeps the label as the accessible name only
 * @param {'xs'|'sm'|'md'|'lg'|'xl'|number} [size='md'] 28 / 36 / 48 / 60 / 76 px, or any number
 * @param {boolean} [prominent] stained with the accent colour
 * @param {boolean} [active] pressed / on state (toggle tools); sets aria-pressed
 * @param {import('react').ElementType} [as='button'] or 'a' when href is set
 * @param {{ orb?, icon?, label? }} [classNames]
 */
export const GlassIconOrb = forwardRef(function GlassIconOrb(props, forwardedRef) {
  const [glass, rest] = splitGlassProps(props);
  const {
    icon,
    label,
    labelPosition = 'below',
    size = 'md',
    prominent = false,
    active,
    as,
    href,
    type,
    disabled,
    className,
    classNames = {},
    style,
    children,
    onPointerMove,
    onPointerLeave,
    ...dom
  } = rest;

  const px = typeof size === 'number' ? size : (ORB_SIZES[size] ?? ORB_SIZES.md);
  const g = useLiquidGlass(
    {
      thickness: Math.round(px * 0.28),
      refraction: 50,
      ...glass,
      tint:
        glass.tint ??
        (prominent || active ? 'color-mix(in srgb, var(--lg-accent) 78%, transparent)' : undefined),
      onPointerMove,
      onPointerLeave,
    },
    null,
  );

  const Component = as ?? (href ? 'a' : 'button');
  const showLabel = label != null && labelPosition !== 'hidden';
  const accessibleName = !showLabel && typeof label === 'string' ? label : undefined;

  return (
    <Component
      ref={forwardedRef}
      href={href}
      type={Component === 'button' ? (type ?? 'button') : type}
      disabled={Component === 'button' ? disabled : undefined}
      aria-disabled={Component !== 'button' && disabled ? true : undefined}
      aria-pressed={active === undefined ? undefined : active}
      aria-label={dom['aria-label'] ?? accessibleName}
      className={cn(
        'group/orb inline-flex shrink-0 cursor-pointer appearance-none items-center border-0 bg-transparent p-0 font-[inherit] text-inherit no-underline select-none',
        labelPosition === 'right' ? 'flex-row gap-2.5' : 'flex-col gap-2',
        'focus-visible:outline-none',
        disabled && 'pointer-events-none opacity-40',
        className,
      )}
      style={{ ...colorVars(glass.colors), ...style }}
      {...dom}
    >
      <span
        ref={g.ref}
        className={cn(
          'glass grid shrink-0 place-items-center [--lg-radius:9999px]',
          'transition-[scale] duration-500 ease-(--lg-spring)',
          'group-hover/orb:scale-[1.06] group-active/orb:scale-[1.12] group-active/orb:duration-150',
          'group-focus-visible/orb:outline-2 group-focus-visible/orb:outline-offset-3 group-focus-visible/orb:outline-(--lg-text)',
          'motion-reduce:transition-none motion-reduce:group-hover/orb:scale-100 motion-reduce:group-active/orb:scale-100',
          (prominent || active) && 'text-(--lg-on-accent)',
          classNames.orb,
        )}
        style={{ ...g.style, width: px, height: px }}
        {...g.dataProps}
        {...g.handlers}
      >
        {g.filter}
        <span className={cn('grid place-items-center', classNames.icon)} style={{ fontSize: px * 0.42 }}>
          {icon ?? children}
        </span>
      </span>
      {showLabel && (
        <span className={cn('text-[13px] leading-tight font-semibold whitespace-nowrap', classNames.label)}>{label}</span>
      )}
    </Component>
  );
});
