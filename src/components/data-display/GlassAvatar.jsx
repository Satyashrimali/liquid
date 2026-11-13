import { forwardRef, useEffect, useState } from 'react';
import { colorVars, splitGlassProps } from '../../context.js';
import { useLiquidGlass } from '../../hooks/useLiquidGlass';
import { avatarGradient, initialsOf, STATUS_COLORS } from '../../lib/avatar.js';
import { softFill } from '../../lib/tones.js';
import { cn } from '../../utils';

export const AVATAR_SIZES = { xs: 24, sm: 32, md: 40, lg: 56, xl: 72, '2xl': 96 };
const SHAPES = { circle: '9999px', rounded: '28%', square: '12%' };

/**
 * Picture, initials or icon for a person or thing. Without a photo (or if it
 * fails to load) it shows initials on a colour picked from the name, so the
 * same person always gets the same colour.
 *
 * @param {string} [src] image URL
 * @param {string} [name] used for initials, colour and alt text
 * @param {string} [alt]
 * @param {import('react').ReactNode} [icon] shown when there is no photo and no name
 * @param {'xs'|'sm'|'md'|'lg'|'xl'|'2xl'|number} [size='md'] 24 / 32 / 40 / 56 / 72 / 96 px
 * @param {'circle'|'rounded'|'square'} [shape='circle']
 * @param {'gradient'|'soft'|'glass'} [appearance='gradient'] background behind initials / icon
 * @param {string} [color] fixed background colour instead of the name colour
 * @param {'online'|'away'|'busy'|'offline'|string} [status] dot in the corner (or any CSS colour)
 * @param {'bottom-right'|'top-right'} [statusPosition='bottom-right']
 * @param {boolean|string} [ring] outline ring; a string sets its colour
 * @param {import('react').ReactNode} [badge] anything pinned to the top-right (count, icon)
 */
export const GlassAvatar = forwardRef(function GlassAvatar(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const {
    src,
    name,
    alt,
    icon,
    size = 'md',
    shape = 'circle',
    appearance = 'gradient',
    color,
    status,
    statusPosition = 'bottom-right',
    statusLabel,
    ring = false,
    badge,
    as: Component = 'span',
    className,
    style,
    children,
    onPointerMove,
    onPointerLeave,
    ...dom
  } = rest;

  const px = typeof size === 'number' ? size : (AVATAR_SIZES[size] ?? AVATAR_SIZES.md);
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);
  const showImage = src && !failed;
  const isGlass = appearance === 'glass' && !showImage;
  const g = useLiquidGlass({ thickness: Math.round(px * 0.2), refraction: 45, ...glass, onPointerMove, onPointerLeave }, null);
  const radius = SHAPES[shape] ?? SHAPES.circle;

  const background = showImage
    ? undefined
    : color
      ? color
      : appearance === 'soft'
        ? softFill('currentColor', 14)
        : appearance === 'gradient'
          ? name
            ? avatarGradient(name)
            : softFill('currentColor', 18)
          : undefined;

  const dotColor = status ? (STATUS_COLORS[status] ?? status) : null;
  const dotSize = Math.max(8, Math.round(px * 0.26));
  const label = alt ?? name;

  return (
    <Component
      ref={ref}
      role={showImage ? undefined : label ? 'img' : undefined}
      aria-label={showImage ? undefined : label}
      className={cn('relative inline-grid shrink-0 place-items-center align-middle', className)}
      style={{ ...colorVars(glass.colors), width: px, height: px, ...style }}
      {...dom}
    >
      <span
        ref={isGlass ? g.ref : undefined}
        className={cn(
          'grid size-full place-items-center overflow-hidden leading-none font-semibold select-none',
          isGlass && 'glass',
          appearance === 'gradient' && !showImage && !color && name && 'text-white',
        )}
        style={{
          borderRadius: radius,
          '--lg-radius': radius,
          background,
          fontSize: Math.max(10, Math.round(px * 0.38)),
          boxShadow: ring ? `0 0 0 ${Math.max(2, Math.round(px / 20))}px ${typeof ring === 'string' ? ring : 'var(--lg-avatar-ring)'}` : undefined,
          ...(isGlass ? g.style : null),
        }}
        {...(isGlass ? g.dataProps : null)}
      >
        {isGlass && g.filter}
        {showImage ? (
          <img src={src} alt={label ?? ''} draggable={false} onError={() => setFailed(true)} className="block size-full object-cover" />
        ) : (
          (children ?? (name ? initialsOf(name) : icon))
        )}
      </span>
      {dotColor && (
        <span
          role={statusLabel ? 'img' : undefined}
          aria-label={statusLabel}
          className={cn('absolute rounded-full', statusPosition === 'top-right' ? 'top-0 right-0' : 'right-0 bottom-0')}
          style={{
            width: dotSize,
            height: dotSize,
            background: dotColor,
            boxShadow: `0 0 0 ${Math.max(2, Math.round(px / 22))}px var(--lg-avatar-ring)`,
            translate: shape === 'circle' ? '-4% -4%' : '25% 25%',
          }}
        />
      )}
      {badge && <span className="absolute -top-1 -right-1">{badge}</span>}
    </Component>
  );
});
