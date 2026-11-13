import { forwardRef } from 'react';
import { colorVars, splitGlassProps } from '../../context.js';
import { GlassSurface } from '../surfaces/GlassSurface';

/**
 * Internal: renders a GlassSurface when `surface` is true, otherwise a plain
 * element (glass props are dropped). Lets list-like components sit on their own
 * glass or inside a card without nesting glass in glass.
 */
export const SurfaceOrDiv = forwardRef(function SurfaceOrDiv({ surface, as = 'div', ...props }, ref) {
  if (surface) return <GlassSurface ref={ref} as={as} {...props} />;
  const [glass, rest] = splitGlassProps(props);
  const Component = as;
  return <Component ref={ref} {...rest} style={{ ...colorVars(glass.colors), ...rest.style }} />;
});
