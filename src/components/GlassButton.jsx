import { forwardRef } from 'react';
import { splitGlassProps } from '../context.js';
import { useLiquidGlass } from '../hooks/useLiquidGlass';
import { cn } from '../utils';

const sizes = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-[15px]',
  lg: 'h-13 px-7 text-base',
  xl: 'h-16 px-9 text-lg',
};

const base = [
  'glass [--lg-radius:9999px] inline-flex items-center justify-center gap-2',
  'appearance-none border-0 no-underline font-[inherit] font-semibold leading-none cursor-pointer select-none whitespace-nowrap',
  // Apple's interactive glass swells under the finger and springs back
  'transition-[scale,translate] duration-500 ease-(--lg-spring)',
  'hover:scale-[1.03] active:scale-[1.08] active:duration-150',
  'focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-(--lg-text)',
  'disabled:pointer-events-none disabled:opacity-45',
  'motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:active:scale-100',
].join(' ');

/**
 * Capsule glass button.
 *
 * @param {'sm' | 'md' | 'lg' | 'xl'} [size='md']
 * @param {boolean} [prominent] stained with the accent colour — reserve for the primary action
 * @param {import('react').ElementType} [as] render as another element or component (default 'button', or 'a' when href is set)
 */
export const GlassButton = forwardRef(function GlassButton(props, forwardedRef) {
  const [glass, { size = 'md', prominent, as, href, type, className, style, children, onPointerMove, onPointerLeave, ...rest }] =
    splitGlassProps(props);
  const g = useLiquidGlass(
    { ...glass, tint: glass.tint ?? (prominent ? 'color-mix(in srgb, var(--lg-accent) 78%, transparent)' : undefined), onPointerMove, onPointerLeave },
    forwardedRef,
  );
  const Component = as ?? (href ? 'a' : 'button');
  return (
    <Component
      ref={g.ref}
      href={href}
      type={Component === 'button' ? (type ?? 'button') : type}
      className={cn(base, sizes[size], prominent && 'text-(--lg-on-accent)', className)}
      style={{ ...g.style, ...style }}
      {...g.dataProps}
      {...g.handlers}
      {...rest}
    >
      {g.filter}
      {children}
    </Component>
  );
});
