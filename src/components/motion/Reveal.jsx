import { Children, cloneElement, forwardRef, isValidElement, useCallback, useEffect, useRef } from 'react';
import { useInView } from '../../hooks/useInView.js';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';

export const REVEAL_EFFECTS = ['fade', 'up', 'down', 'left', 'right', 'zoom', 'blur', 'flip', 'clip'];

/** How a revealed element looks before it comes into view. */
function hiddenStyle(effect, d) {
  switch (effect) {
    case 'fade':
      return { opacity: 0 };
    case 'down':
      return { opacity: 0, transform: `translate3d(0, ${-d}px, 0)` };
    case 'left':
      return { opacity: 0, transform: `translate3d(${d}px, 0, 0)` };
    case 'right':
      return { opacity: 0, transform: `translate3d(${-d}px, 0, 0)` };
    case 'zoom':
      return { opacity: 0, transform: 'scale(0.88)' };
    case 'blur':
      return { opacity: 0, filter: 'blur(14px)', transform: `translate3d(0, ${d / 2}px, 0)` };
    case 'flip':
      return { opacity: 0, transform: `perspective(900px) rotateX(28deg) translate3d(0, ${d}px, 0)`, transformOrigin: '50% 0' };
    case 'clip':
      return { clipPath: 'inset(0 0 100% 0)', transform: `translate3d(0, ${d / 2}px, 0)` };
    default: // up
      return { opacity: 0, transform: `translate3d(0, ${d}px, 0)` };
  }
}
const SHOWN = { opacity: 1, transform: 'none', filter: 'none', clipPath: 'inset(0 0 0 0)' };

/**
 * Animates its content in when it scrolls into view — the entrance you see on
 * product pages. With `stagger`, each direct child comes in a little after the
 * one before (children must accept `style`, as DOM elements do).
 *
 * Effects (the direction is where it moves *to*): fade, up, down, left, right,
 * zoom, blur, flip, clip (wipes in from the bottom).
 * With Reduce Motion everything just fades.
 *
 * @param {'fade'|'up'|'down'|'left'|'right'|'zoom'|'blur'|'flip'|'clip'} [effect='up']
 * @param {number} [distance=32] px travelled
 * @param {number} [duration=800] ms
 * @param {number} [delay=0] ms
 * @param {number} [stagger=0] ms between direct children (0 = animate as one)
 * @param {string} [easing] CSS timing function
 * @param {boolean} [once=true] stay shown; false hides it again when it leaves
 * @param {number} [threshold=0.2] how much must be visible, 0–1
 * @param {string} [rootMargin='0px 0px -8% 0px']
 * @param {boolean} [show] control it yourself instead of scrolling
 * @param {Ref | Element} [scrollContainer] the scrolling element (default: the window)
 * @param {(shown: boolean) => void} [onReveal]
 * @param {import('react').ElementType} [as='div']
 */
export const Reveal = forwardRef(function Reveal(
  {
    effect = 'up',
    distance = 32,
    duration = 800,
    delay = 0,
    stagger = 0,
    easing = 'cubic-bezier(0.22, 1, 0.36, 1)',
    once = true,
    threshold = 0.2,
    rootMargin = '0px 0px -8% 0px',
    show,
    scrollContainer,
    onReveal,
    as: Tag = 'div',
    children,
    style,
    ...dom
  },
  forwardedRef,
) {
  const inner = useRef(null);
  const ref = useCallback(
    (node) => {
      inner.current = node;
      if (typeof forwardedRef === 'function') forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    },
    [forwardedRef],
  );
  const reduce = useReducedMotion();
  const inView = useInView(inner, { threshold, rootMargin, once, scrollContainer, enabled: show === undefined });
  const shown = show ?? inView;

  const onRevealRef = useRef(onReveal);
  onRevealRef.current = onReveal;
  const lastShown = useRef(shown);
  useEffect(() => {
    if (lastShown.current === shown) return;
    lastShown.current = shown;
    onRevealRef.current?.(shown);
  }, [shown]);

  const look = (wait) => ({
    ...(shown ? SHOWN : reduce ? { opacity: 0 } : hiddenStyle(effect, distance)),
    transition: ['opacity', 'transform', 'filter', 'clip-path'].map((p) => `${p} ${reduce ? 300 : duration}ms ${easing} ${shown ? wait : 0}ms`).join(', '),
  });

  if (stagger > 0) {
    let i = 0;
    return (
      <Tag ref={ref} style={style} {...dom}>
        {Children.map(children, (child) => {
          if (!isValidElement(child)) return child;
          const wait = delay + (reduce ? 0 : i++ * stagger);
          return cloneElement(child, { style: { ...child.props.style, ...look(wait) } });
        })}
      </Tag>
    );
  }

  return (
    <Tag ref={ref} style={{ ...style, ...look(delay) }} {...dom}>
      {children}
    </Tag>
  );
});
