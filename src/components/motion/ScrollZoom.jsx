import { forwardRef, useCallback, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { useScrollProgress } from '../../hooks/useScrollProgress.js';
import { mix, remap } from '../../lib/scroll.js';
import { cn } from '../../utils';

const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/**
 * The product-launch hero: the section pins while you scroll, and a framed
 * photo or video grows from a rounded card into the whole view. An intro
 * (headline) fades away as it grows; your overlay content fades in at the end.
 * Scroll-linked (it follows the scrollbar both ways), no re-renders.
 * With Reduce Motion it shows the finished state.
 *
 * @param {string | ReactNode} media image URL, or any node (video, canvas)
 * @param {string} [alt]
 * @param {ReactNode} [intro] shown over the small card at the start, fades out
 * @param {ReactNode} [children] overlay content, fades in when the media fills the view
 * @param {number} [length=2.6] how long the section is, in view heights (more = slower)
 * @param {number} [startScale=0.5] size of the card at the start, share of the view
 * @param {number} [startRadius=36] px corner radius at the start
 * @param {number} [zoom=0.18] the image itself starts this much larger and settles
 * @param {number} [dim=0.35] darkening behind the overlay content at the end, 0–1
 * @param {Ref | Element} [scrollContainer] default: the window
 * @param {{ sticky?, frame?, media?, intro?, overlay? }} [classNames]
 */
export const ScrollZoom = forwardRef(function ScrollZoom(
  { media, alt = '', intro, children, length = 2.6, startScale = 0.5, startRadius = 36, zoom = 0.18, dim = 0.35, scrollContainer, className, classNames = {}, style, ...dom },
  ref,
) {
  const root = useRef(null);
  const frame = useRef(null);
  const inner = useRef(null);
  const introEl = useRef(null);
  const overlay = useRef(null);
  const shade = useRef(null);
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
      const grow = reduce ? 1 : easeInOut(remap(contain, 0.04, 0.72));
      const s = mix(startScale, 1, grow);
      const inset = ((1 - s) / 2) * 100;
      if (frame.current) frame.current.style.clipPath = `inset(${inset.toFixed(2)}% ${inset.toFixed(2)}% round ${mix(startRadius, 0, grow).toFixed(1)}px)`;
      if (inner.current) inner.current.style.transform = `scale(${(1 + zoom * (1 - grow)).toFixed(4)})`;
      const introOut = reduce ? 1 : remap(contain, 0, 0.32);
      if (introEl.current) {
        introEl.current.style.opacity = (1 - introOut).toFixed(3);
        introEl.current.style.transform = `translate3d(0, ${(-introOut * 60).toFixed(1)}px, 0) scale(${(1 - introOut * 0.06).toFixed(4)})`;
      }
      const overlayIn = reduce ? 1 : remap(contain, 0.7, 0.9);
      if (overlay.current) {
        overlay.current.style.opacity = overlayIn.toFixed(3);
        overlay.current.style.transform = `translate3d(0, ${((1 - overlayIn) * 30).toFixed(1)}px, 0)`;
        overlay.current.style.pointerEvents = overlayIn > 0.5 ? 'auto' : 'none';
      }
      if (shade.current) shade.current.style.opacity = (overlayIn * dim).toFixed(3);
    },
    { scrollContainer },
  );

  const view = vh ? `${vh}px` : '100svh';
  const total = vh ? `${Math.round(vh * Math.max(1, length))}px` : `${Math.max(1, length) * 100}svh`;

  return (
    <div ref={setRoot} className={cn('relative', className)} style={{ height: total, ...style }} {...dom}>
      <div className={cn('sticky top-0 overflow-hidden', classNames.sticky)} style={{ height: view }}>
        <div ref={frame} className={cn('absolute inset-0 overflow-hidden will-change-[clip-path]', classNames.frame)} style={{ clipPath: `inset(25% 25% round ${startRadius}px)` }}>
          <div ref={inner} className={cn('size-full will-change-transform', classNames.media)}>
            {typeof media === 'string' ? <img src={media} alt={alt} draggable={false} className="size-full object-cover" /> : media}
          </div>
          <div ref={shade} className="pointer-events-none absolute inset-0 bg-black" style={{ opacity: 0 }} />
        </div>
        {intro && (
          <div ref={introEl} className={cn('pointer-events-none absolute inset-0 grid place-items-center p-6 text-center', classNames.intro)}>
            {intro}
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
