import { Children, forwardRef, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { cn } from '../../utils';

/**
 * An endless, seamless row (or column) of logos, product cards, quotes or
 * headlines drifting past. Repeats the content as often as it takes to fill
 * the space; pauses on hover and keyboard focus. With Reduce Motion it stops
 * and becomes a scrollable row.
 *
 * @param {ReactNode} children the items
 * @param {number} [speed=40] px per second
 * @param {'left'|'right'|'up'|'down'} [direction='left']
 * @param {number} [gap=24] px between items
 * @param {boolean} [pauseOnHover=true]
 * @param {boolean} [paused]
 * @param {boolean} [fade=true] fade the items out at the edges
 * @param {number} [fadeSize=72] px
 * @param {{ track?, group?, item? }} [classNames]
 */
export const Marquee = forwardRef(function Marquee(
  { children, speed = 40, direction = 'left', gap = 24, pauseOnHover = true, paused = false, fade = true, fadeSize = 72, className, classNames = {}, style, ...dom },
  ref,
) {
  const vertical = direction === 'up' || direction === 'down';
  const reverse = direction === 'right' || direction === 'down';
  const box = useRef(null);
  const group = useRef(null);
  const [m, setM] = useState({ copies: 1, length: 0 });
  const reduce = useReducedMotion();

  useEffect(() => {
    const b = box.current;
    const g = group.current;
    if (!b || !g) return undefined;
    const measure = () => {
      const length = (vertical ? g.offsetHeight : g.offsetWidth) + gap;
      const room = vertical ? b.clientHeight : b.clientWidth;
      const copies = Math.max(1, Math.ceil(room / Math.max(1, length)));
      setM((prev) => (prev.copies === copies && prev.length === length ? prev : { copies, length }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(b);
    ro.observe(g);
    return () => ro.disconnect();
  }, [vertical, gap]);

  const items = Children.toArray(children);
  const flow = vertical ? 'flex-col' : 'flex-row';
  const groupEl = (key, hidden, measureRef) => (
    <div
      key={key}
      ref={measureRef}
      aria-hidden={hidden || undefined}
      inert={hidden || undefined}
      className={cn('flex shrink-0', flow, classNames.group)}
      style={{ gap, [vertical ? 'paddingBottom' : 'paddingRight']: gap }}
    >
      {items.map((child, i) => (
        <div key={child.key ?? i} className={cn('shrink-0', classNames.item)}>
          {child}
        </div>
      ))}
    </div>
  );

  const edge = vertical
    ? `linear-gradient(to bottom, transparent, #000 ${fadeSize}px, #000 calc(100% - ${fadeSize}px), transparent)`
    : `linear-gradient(to right, transparent, #000 ${fadeSize}px, #000 calc(100% - ${fadeSize}px), transparent)`;

  // One "half" = the content repeated enough to fill the box; the track holds two halves and slides by one.
  const half = (h) => Array.from({ length: m.copies }, (_, c) => groupEl(`${h}-${c}`, h > 0 || c > 0, h === 0 && c === 0 ? group : undefined));

  return (
    <div
      ref={(node) => {
        box.current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) ref.current = node;
      }}
      className={cn('lg-marquee relative', reduce ? (vertical ? 'overflow-y-auto' : 'overflow-x-auto') : 'overflow-hidden', className)}
      data-pause-on-hover={pauseOnHover || undefined}
      style={{ maskImage: fade ? edge : undefined, WebkitMaskImage: fade ? edge : undefined, ...style }}
      {...dom}
    >
      <div
        className={cn(reduce ? '' : 'lg-marquee-track', 'flex', vertical ? 'h-max flex-col' : 'w-max', classNames.track)}
        data-axis={vertical ? 'y' : 'x'}
        style={{
          '--lg-marquee-duration': `${((m.length * m.copies) / Math.max(1, speed)).toFixed(2)}s`,
          '--lg-play': paused || !m.length ? 'paused' : 'running',
          animationDirection: reverse ? 'reverse' : 'normal',
        }}
      >
        {reduce ? groupEl('only', false, group) : [...half(0), ...half(1)]}
      </div>
    </div>
  );
});
