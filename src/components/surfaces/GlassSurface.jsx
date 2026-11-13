import { forwardRef } from 'react';
import { splitGlassProps } from '../../context.js';
import { useLiquidGlass } from '../../hooks/useLiquidGlass';
import { cn } from '../../utils';

/**
 * The base liquid glass material. Put anything inside it.
 * Accepts every glass setting: variant, light, lightIntensity, thickness,
 * refraction, chromatic, liquidity, blur, saturation, brightness, shadow, dim, tint, radius.
 *
 * @param {import('react').ElementType} [as='div'] render as any element or component (section, a, button, Link…)
 */
export const GlassSurface = forwardRef(function GlassSurface(props, forwardedRef) {
  const [glass, { as: Component = 'div', className, style, children, onPointerMove, onPointerLeave, ...rest }] = splitGlassProps(props);
  const g = useLiquidGlass({ ...glass, onPointerMove, onPointerLeave }, forwardedRef);
  return (
    <Component
      ref={g.ref}
      className={cn('glass', className)}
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
