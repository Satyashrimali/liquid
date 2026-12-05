import { forwardRef, useCallback, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { useScrollProgress } from '../../hooks/useScrollProgress.js';
import { mix, remap } from '../../lib/scroll.js';
import { cn } from '../../utils';

const ease = (t) => t * t * (3 - 2 * t);

/**
 * A pinned reveal: a photo or video is seen first through a shape — giant
 * letters, a circle, a diamond — and as you scroll the shape grows until the
 * media fills the view. Then your content fades in over it.
 * Scroll-linked, no re-renders. With Reduce Motion it shows the finished state.
 *
 *   text    – the media shows through huge letters that zoom past you
 *   circle  – a spotlight that opens up
 *   diamond – a rotated square that opens up
 *
 * @param {string | ReactNode} media image URL, or any node
 * @param {'text'|'circle'|'diamond'} [shape='text']
 * @param {string} [text='GLASS'] the letters (shape text)
 * @param {string} [color='#000'] colour around the shape (match your page)
 * @param {number} [length=2.8] section length in view heights
 * @param {string} [origin='50% 50%'] where the text zooms into
 * @param {ReactNode} [children] shown over the media at the end
 * @param {Ref | Element} [scrollContainer]
 * @param {{ sticky?, media?, text?, overlay? }} [classNames]
 */
export const ScrollMask = forwardRef(function ScrollMask(
  { media, alt = '', shape = 'text', text = 'GLASS', color = '#000', length = 2.8, origin = '50% 50%', children, scrollContainer, className, classNames = {}, style, ...dom },
  ref,
) {
  const root = useRef(null);
  const mediaEl = useRef(null);
  const knock = useRef(null);
  const overlay = useRef(null);
  const [vh, setVh] = useState(null);
  const reduce = useReducedMotion();

  const setRoot = useCallback(
    (node) => {
      root.current = node;
      if (typeof ref === 'function') ref(node);
      else if (ref) ref.current = node;
    },
    [ref],
  );

  useScrollProgress(
    root,
    ({ vh: h, contain }) => {
      setVh((prev) => (prev === h ? prev : h));
      const p = reduce ? 1 : ease(remap(contain, 0.02, 0.78));
      if (shape === 'text' && knock.current) {
        // the letters zoom until they cover everything, then the black around them fades away
        knock.current.style.transform = `scale(${mix(1, 38, p * p * p).toFixed(3)})`;
        knock.current.style.opacity = (1 - remap(p, 0.55, 0.9)).toFixed(3);
      }
      if (shape !== 'text' && mediaEl.current) {
        const r = mix(9, 75, p);
        mediaEl.current.style.clipPath = shape === 'circle' ? `circle(${r.toFixed(2)}% at 50% 50%)` : `polygon(50% ${50 - r * 1.42}%, ${50 + r * 1.42}% 50%, 50% ${50 + r * 1.42}%, ${50 - r * 1.42}% 50%)`;
      }
      if (mediaEl.current) mediaEl.current.style.transform = `scale(${mix(1.25, 1, p).toFixed(4)})`;
      const o = reduce ? 1 : remap(contain, 0.8, 0.95);
      if (overlay.current) {
        overlay.current.style.opacity = o.toFixed(3);
        overlay.current.style.transform = `translate3d(0, ${((1 - o) * 24).toFixed(1)}px, 0)`;
        overlay.current.style.pointerEvents = o > 0.5 ? 'auto' : 'none';
      }
    },
    { scrollContainer },
  );

  const view = vh ? `${vh}px` : '100svh';
  const total = vh ? `${Math.round(vh * Math.max(1.2, length))}px` : `${Math.max(1.2, length) * 100}svh`;

  return (
    <div ref={setRoot} className={cn('relative', className)} style={{ height: total, ...style }} {...dom}>
      <div className={cn('sticky top-0 overflow-hidden', classNames.sticky)} style={{ height: view, background: color }}>
        <div ref={mediaEl} className={cn('absolute inset-0 will-change-transform', classNames.media)} style={shape !== 'text' ? { clipPath: 'circle(9% at 50% 50%)' } : undefined}>
          {typeof media === 'string' ? <img src={media} alt={alt} draggable={false} className="size-full object-cover" /> : media}
        </div>
        {shape === 'text' && (
          // Black with white letters, multiplied over the media: the letters become windows.
          <div
            ref={knock}
            aria-hidden="true"
            className={cn('absolute inset-0 grid place-items-center text-center font-black tracking-tighter text-white uppercase will-change-transform', classNames.text)}
            style={{ background: color, mixBlendMode: 'multiply', transformOrigin: origin, fontSize: `clamp(64px, ${Math.min(26, 120 / Math.max(3, text.length))}vw, 420px)`, lineHeight: 0.85 }}
          >
            {text}
          </div>
        )}
        {children && (
          <div ref={overlay} className={cn('absolute inset-0 grid place-items-center p-6 text-center', classNames.overlay)} style={{ opacity: 0, pointerEvents: 'none' }}>
            {children}
          </div>
        )}
      </div>
    </div>
  );
});
