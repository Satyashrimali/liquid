import { Children, forwardRef, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { resolveContainer } from '../../lib/scroll.js';
import { cn } from '../../utils';

/**
 * A line of big type drifting sideways that speeds up and leans as you
 * scroll, and turns round when you scroll back up. Stack two going opposite
 * ways for a bold section break. Still with Reduce Motion.
 *
 * @param {ReactNode} children what repeats (text, or text with icons)
 * @param {number} [speed=50] px per second at rest
 * @param {number} [velocity=1] how much scrolling speeds it up
 * @param {'left'|'right'} [direction='left']
 * @param {number} [skew=10] most it leans while scrolling fast, degrees
 * @param {boolean} [reverseOnScrollUp=true]
 * @param {number} [gap=48] px between repeats
 * @param {Ref | Element} [scrollContainer]
 * @param {{ track?, item? }} [classNames]
 */
export const ScrollVelocity = forwardRef(function ScrollVelocity(
  { children, speed = 50, velocity = 1, direction = 'left', skew = 10, reverseOnScrollUp = true, gap = 48, scrollContainer, className, classNames = {}, style, ...dom },
  ref,
) {
  const box = useRef(null);
  const track = useRef(null);
  const first = useRef(null);
  const [copies, setCopies] = useState(2);
  const reduce = useReducedMotion();
  const live = useRef({});
  live.current = { speed, velocity, direction, skew, reverseOnScrollUp, gap };

  useEffect(() => {
    const b = box.current;
    const f = first.current;
    if (!b || !f) return undefined;
    const measure = () => setCopies(Math.max(2, Math.ceil(b.clientWidth / Math.max(1, f.offsetWidth + gap)) + 1));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(b);
    ro.observe(f);
    return () => ro.disconnect();
  }, [gap]);

  useEffect(() => {
    if (reduce) return undefined;
    const container = resolveContainer(scrollContainer);
    const read = () => (container ? container.scrollTop : window.scrollY);
    let lastY = read();
    let v = 0;
    let x = 0;
    let sign = 1;
    let frame = 0;
    let last = 0;
    let visible = true;
    const loop = (now) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      const y = read();
      const raw = dt ? (y - lastY) / dt : 0;
      lastY = y;
      v += (raw - v) * Math.min(1, dt * 6);
      const o = live.current;
      if (o.reverseOnScrollUp && Math.abs(v) > 20) sign = v < 0 ? -1 : 1;
      const dir = (o.direction === 'right' ? 1 : -1) * sign;
      const unit = (first.current?.offsetWidth ?? 0) + o.gap;
      x += dir * (o.speed + Math.abs(v) * 0.4 * o.velocity) * dt;
      if (unit > 0) x = ((x % unit) - unit) % unit;
      const lean = Math.max(-o.skew, Math.min(o.skew, (-v / 120) * o.skew * 0.5 * (o.direction === 'right' ? -1 : 1)));
      if (track.current) track.current.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0) skewX(${lean.toFixed(2)}deg)`;
      frame = visible ? requestAnimationFrame(loop) : 0;
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !frame) {
        last = 0;
        frame = requestAnimationFrame(loop);
      }
    });
    io.observe(box.current);
    frame = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
    };
  }, [scrollContainer, reduce]);

  const items = Children.toArray(children);
  return (
    <div
      ref={(node) => {
        box.current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) ref.current = node;
      }}
      className={cn('relative overflow-hidden whitespace-nowrap', className)}
      style={style}
      {...dom}
    >
      <div ref={track} className={cn('flex w-max will-change-transform', classNames.track)} style={{ gap }}>
        {Array.from({ length: copies }, (_, c) => (
          <div key={c} ref={c === 0 ? first : undefined} aria-hidden={c > 0 || undefined} className={cn('flex shrink-0 items-center', classNames.item)} style={{ gap }}>
            {items}
          </div>
        ))}
      </div>
    </div>
  );
});
