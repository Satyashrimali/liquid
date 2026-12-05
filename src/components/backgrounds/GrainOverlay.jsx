import { forwardRef } from 'react';
import { cn } from '../../utils';

/** Fine film grain, as an SVG noise tile. Hides banding in large gradients. */
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

/**
 * Film-grain layer. Fills its positioned parent and sits behind the content
 * (z-index -1 inside an `isolate` parent), like the light layers of the glass.
 * Every background has a `grain` prop that adds one.
 *
 * @param {number} [opacity=0.08] 0–1
 * @param {string} [blendMode='overlay'] CSS mix-blend-mode
 */
export const GrainOverlay = forwardRef(function GrainOverlay({ opacity = 0.08, blendMode = 'overlay', className, style, ...dom }, ref) {
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 -z-10', className)}
      style={{ backgroundImage: GRAIN, opacity, mixBlendMode: blendMode, ...style }}
      {...dom}
    />
  );
});
