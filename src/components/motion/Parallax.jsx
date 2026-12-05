import { forwardRef, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { useScrollProgress } from '../../hooks/useScrollProgress.js';
import { cn } from '../../utils';

/**
 * Moves its content at a different speed from the page as you scroll, for
 * depth. Positive `distance` runs ahead of the scroll (feels closer); negative
 * lags behind (feels further away). Can also scale, rotate and fade towards
 * the edges of the view. Scroll-linked, no re-renders. Off with Reduce Motion.
 *
 * The outer element stays put (it is what gets measured); the inner one moves.
 *
 * @param {number} [distance=120] px travelled while it crosses the view
 * @param {'y'|'x'} [axis='y']
 * @param {number} [scale=0] extra scale at the centre of the view (0.2 → 1.2×)
 * @param {number} [rotate=0] degrees turned while it crosses the view
 * @param {boolean} [fade=false] fade out towards the top and bottom
 * @param {boolean} [disabled]
 * @param {Ref | Element} [scrollContainer] default: the window
 * @param {import('react').ElementType} [as='div']
 * @param {{ inner? }} [classNames]
 */
export const Parallax = forwardRef(function Parallax(
  { distance = 120, axis = 'y', scale = 0, rotate = 0, fade = false, disabled = false, scrollContainer, as: Tag = 'div', className, classNames = {}, children, ...dom },
  ref,
) {
  const outer = useRef(null);
  const inner = useRef(null);
  const reduce = useReducedMotion();
  const off = disabled || reduce;

  useScrollProgress(
    outer,
    ({ cover }) => {
      const el = inner.current;
      if (!el) return;
      const c = cover - 0.5; // -0.5 entering … 0.5 leaving
      const shift = (-c * distance).toFixed(2);
      const s = 1 + scale * (1 - Math.min(1, Math.abs(c) * 2));
      el.style.transform = `translate3d(${axis === 'x' ? shift : 0}px, ${axis === 'x' ? 0 : shift}px, 0) scale(${s.toFixed(4)}) rotate(${(c * rotate).toFixed(2)}deg)`;
      if (fade) el.style.opacity = (1 - Math.max(0, Math.abs(c) * 2 - 0.35) / 0.65).toFixed(3);
    },
    { scrollContainer, enabled: !off },
  );

  return (
    <Tag
      ref={(node) => {
        outer.current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) ref.current = node;
      }}
      className={className}
      {...dom}
    >
      <div ref={inner} className={cn('will-change-transform', classNames.inner)} style={off ? { transform: 'none', opacity: 1 } : undefined}>
        {children}
      </div>
    </Tag>
  );
});
