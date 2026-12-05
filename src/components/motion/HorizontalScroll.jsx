import { Children, forwardRef, useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { useScrollProgress } from '../../hooks/useScrollProgress.js';
import { cn } from '../../utils';

/**
 * A pinned shelf: the section holds still while scrolling down slides a row of
 * cards sideways, then the page carries on. The section is exactly as tall as
 * the row needs. With Reduce Motion it becomes an ordinary swipeable row.
 *
 * @param {ReactNode} children the cards, one child each
 * @param {ReactNode} [header] shown above the row, pinned with it
 * @param {number} [gap=24] px between cards
 * @param {number} [padding=24] px before the first and after the last card
 * @param {boolean} [progress=true] a thin progress line under the row
 * @param {Ref | Element} [scrollContainer] default: the window
 * @param {{ sticky?, header?, track?, item?, progress? }} [classNames]
 */
export const HorizontalScroll = forwardRef(function HorizontalScroll(
  { children, header, gap = 24, padding = 24, progress = true, scrollContainer, className, classNames = {}, style, ...dom },
  ref,
) {
  const root = useRef(null);
  const track = useRef(null);
  const bar = useRef(null);
  const [size, setSize] = useState({ vh: 0, overflow: 0 });
  const reduce = useReducedMotion();

  const setRoot = useCallback(
    (node) => {
      root.current = node;
      if (typeof ref === 'function') ref(node);
      else if (ref) ref.current = node;
    },
    [ref],
  );

  // How far the row sticks out past the section.
  useEffect(() => {
    const t = track.current;
    const r = root.current;
    if (!t || !r) return undefined;
    const measure = () => setSize((s) => ({ ...s, overflow: Math.max(0, t.scrollWidth - r.clientWidth) }));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(t);
    ro.observe(r);
    return () => ro.disconnect();
  }, []);

  useScrollProgress(
    root,
    ({ vh, contain }) => {
      setSize((s) => (s.vh === vh ? s : { ...s, vh }));
      if (track.current) track.current.style.transform = `translate3d(${(-contain * size.overflow).toFixed(1)}px, 0, 0)`;
      if (bar.current) bar.current.style.transform = `scaleX(${contain.toFixed(4)})`;
    },
    { scrollContainer, enabled: !reduce },
  );

  const items = Children.toArray(children);
  const row = (
    <div
      ref={track}
      className={cn('flex w-max will-change-transform', classNames.track)}
      style={{ gap, paddingInline: padding }}
    >
      {items.map((child, i) => (
        <div key={child.key ?? i} className={cn('shrink-0', classNames.item)}>
          {child}
        </div>
      ))}
    </div>
  );

  if (reduce) {
    return (
      <div ref={setRoot} className={cn('relative flex flex-col gap-6 py-6', className)} style={style} {...dom}>
        {header && <div className={classNames.header}>{header}</div>}
        <div className="overflow-x-auto [scrollbar-width:none]">{row}</div>
      </div>
    );
  }

  const vh = size.vh || 800;
  return (
    <div ref={setRoot} className={cn('relative', className)} style={{ height: vh + size.overflow, ...style }} {...dom}>
      <div className={cn('sticky top-0 flex flex-col justify-center gap-8 overflow-hidden', classNames.sticky)} style={{ height: vh }}>
        {header && <div className={cn('shrink-0', classNames.header)} style={{ paddingInline: padding }}>{header}</div>}
        {row}
        {progress && (
          <div className="shrink-0" style={{ paddingInline: padding }}>
            <div className={cn('h-[3px] overflow-hidden rounded-full bg-(--lg-track)', classNames.progress)}>
              <div ref={bar} className="h-full origin-left rounded-full bg-current" style={{ transform: 'scaleX(0)' }} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
});
