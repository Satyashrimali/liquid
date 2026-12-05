import { forwardRef, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { useScrollProgress } from '../../hooks/useScrollProgress.js';
import { mix, remap } from '../../lib/scroll.js';
import { cn } from '../../utils';
import { GlassSurface } from '../surfaces/GlassSurface';

/**
 * Show off a screenshot or an app: it arrives tipped back in 3D, like a
 * tablet lying on a desk, and stands up flat and full-size as it scrolls to
 * the middle of the view. Put it in a device bezel, a glass frame, or nothing.
 * Scroll-linked, no re-renders. Flat with Reduce Motion.
 *
 * @param {ReactNode} children the screen content (an <img>, your own UI…)
 * @param {ReactNode} [header] heading above, which rises a little slower
 * @param {'device'|'glass'|'none'} [frame='device']
 * @param {number} [rotate=28] degrees tipped back at the start
 * @param {number} [startScale=0.9]
 * @param {number} [aspectRatio=16/10] of the screen
 * @param {number} [screenRadius=18] px
 * @param {Ref | Element} [scrollContainer]
 * @param {{ header?, frame?, screen? }} [classNames]
 */
export const ScrollTilt = forwardRef(function ScrollTilt(
  { children, header, frame = 'device', rotate = 28, startScale = 0.9, aspectRatio = 16 / 10, screenRadius = 18, scrollContainer, className, classNames = {}, style, ...dom },
  ref,
) {
  const root = useRef(null);
  const tilt = useRef(null);
  const head = useRef(null);
  const reduce = useReducedMotion();

  useScrollProgress(
    root,
    ({ top, height, vh }) => {
      // 0 as the section's top enters the bottom of the view, 1 once its middle reaches the middle
      const p = reduce ? 1 : remap(vh - top, vh * 0.1, vh * 0.5 + height * 0.5);
      if (tilt.current) tilt.current.style.transform = `rotateX(${mix(rotate, 0, p).toFixed(2)}deg) scale(${mix(startScale, 1, p).toFixed(4)}) translate3d(0, ${mix(40, 0, p).toFixed(1)}px, 0)`;
      if (head.current) head.current.style.transform = `translate3d(0, ${mix(60, 0, p).toFixed(1)}px, 0)`;
    },
    { scrollContainer },
  );

  const screen = (
    <div className={cn('relative w-full overflow-hidden bg-black', classNames.screen)} style={{ aspectRatio, borderRadius: frame === 'none' ? screenRadius : screenRadius - 6 }}>
      {children}
    </div>
  );

  return (
    <div
      ref={(node) => {
        root.current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) ref.current = node;
      }}
      className={cn('relative flex flex-col items-center gap-10', className)}
      style={style}
      {...dom}
    >
      {header && (
        <div ref={head} className={cn('will-change-transform', classNames.header)}>
          {header}
        </div>
      )}
      <div className="w-full" style={{ perspective: 1200 }}>
        <div ref={tilt} className="w-full origin-center will-change-transform">
          {frame === 'glass' ? (
            <GlassSurface radius={screenRadius + 8} className={cn('p-3', classNames.frame)}>
              {screen}
            </GlassSurface>
          ) : frame === 'device' ? (
            <div
              className={cn('rounded-[28px] bg-[#1c1c1e] p-3 shadow-[0_0_0_1px_rgb(255_255_255/0.08),0_40px_100px_rgb(0_0_0/0.6)]', classNames.frame)}
              style={{ borderRadius: screenRadius + 10 }}
            >
              {screen}
            </div>
          ) : (
            screen
          )}
        </div>
      </div>
    </div>
  );
});
