import { forwardRef, useEffect, useRef, useState } from 'react';
import { colorVars, splitGlassProps } from '../../context.js';
import { clamp, measureScroll, resolveContainer, scrollToTop } from '../../lib/scroll.js';
import { cn } from '../../utils';
import { GlassSurface } from '../surfaces/GlassSurface';

export const SCROLL_PROGRESS_LABELS = {
  backToTop: 'Back to top',
  progress: 'Reading progress',
};

const PLACEMENTS = {
  'top-left': 'top-4 left-4',
  'top-right': 'top-4 right-4',
  'top-center': 'top-4 left-1/2 -translate-x-1/2',
  'bottom-left': 'bottom-4 left-4',
  'bottom-right': 'bottom-4 right-4',
  'bottom-center': 'bottom-4 left-1/2 -translate-x-1/2',
};

/**
 * How far you've scrolled: a thin bar along the edge of the window, a glass
 * ring that doubles as a back-to-top button, or a glass pill with the
 * percentage and a label. Follows the whole page, a scrolling box, or one
 * article (`target`). Updates without re-rendering.
 *
 * @param {'bar'|'ring'|'pill'} [appearance='bar']
 * @param {'top'|'bottom'|'top-left'|'top-right'|'top-center'|'bottom-left'|'bottom-right'|'bottom-center'} [placement] bar: top/bottom; ring & pill: a corner (default bottom-right / bottom-center)
 * @param {boolean} [fixed=true] pin to the window; false = render in place, you position it
 * @param {Ref} [target] follow this element (read-through progress of an article) instead of the whole scroll area
 * @param {Ref | Element} [scrollContainer] default: the window
 * @param {number} [showAfter=0] hide the ring / pill until this progress (0–1)
 * @param {boolean} [backToTop=true] ring / pill scroll back to the top when pressed
 * @param {ReactNode} [label] text in the pill, before the percentage
 * @param {number} [size=48] ring size, px
 * @param {number} [barHeight=3] bar thickness, px
 * @param {string} [color] fill colour (default: accent)
 * @param {(progress: number) => void} [onProgress]
 * @param {Partial<typeof SCROLL_PROGRESS_LABELS>} [labels]
 * @param {{ bar?, fill?, ring?, pill?, value? }} [classNames]
 */
export const GlassScrollProgress = forwardRef(function GlassScrollProgress(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const {
    appearance = 'bar',
    placement,
    fixed = true,
    target,
    scrollContainer,
    showAfter = 0,
    backToTop = true,
    label,
    size = 48,
    barHeight = 3,
    color,
    onProgress,
    labels: labelsProp,
    className,
    classNames = {},
    style,
    ...dom
  } = rest;
  const labels = { ...SCROLL_PROGRESS_LABELS, ...labelsProp };

  const fill = useRef(null);
  const ring = useRef(null);
  const value = useRef(null);
  const [visible, setVisible] = useState(showAfter <= 0);
  const cb = useRef(onProgress);
  cb.current = onProgress;

  useEffect(() => {
    const container = resolveContainer(scrollContainer);
    const scroller = container ?? window;
    let frame = 0;
    const update = () => {
      frame = 0;
      let p;
      const el = target?.current;
      if (el) p = measureScroll(el, container).contain;
      else if (container) p = container.scrollTop / Math.max(1, container.scrollHeight - container.clientHeight);
      else {
        const doc = document.documentElement;
        p = window.scrollY / Math.max(1, doc.scrollHeight - window.innerHeight);
      }
      p = clamp(p);
      if (fill.current) fill.current.style.transform = `scaleX(${p.toFixed(4)})`;
      if (ring.current) ring.current.style.strokeDashoffset = (1 - p).toFixed(4);
      if (value.current) value.current.textContent = `${Math.round(p * 100)}%`;
      setVisible(p >= showAfter && (showAfter <= 0 || p > 0));
      cb.current?.(p);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    scroller.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      scroller.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [scrollContainer, target, showAfter]);

  const accent = color ?? 'var(--lg-accent)';
  const toTop = backToTop ? () => scrollToTop(resolveContainer(scrollContainer)) : undefined;

  if (appearance === 'bar') {
    const where = placement === 'bottom' ? 'bottom-0' : 'top-0';
    return (
      <div
        ref={ref}
        role="progressbar"
        aria-label={labels.progress}
        className={cn(fixed ? `fixed inset-x-0 ${where} z-50` : 'relative w-full', 'pointer-events-none overflow-hidden', classNames.bar, className)}
        style={{ height: barHeight, ...colorVars(glass.colors), ...style }}
        {...dom}
      >
        <div
          ref={fill}
          className={cn('h-full origin-left', classNames.fill)}
          style={{ transform: 'scaleX(0)', background: `linear-gradient(90deg, color-mix(in srgb, ${accent} 55%, transparent), ${accent})`, boxShadow: `0 0 12px ${accent}` }}
        />
      </div>
    );
  }

  const spot = PLACEMENTS[placement] ?? PLACEMENTS[appearance === 'ring' ? 'bottom-right' : 'bottom-center'];
  const r = 15.9155; // circumference 100 → pathLength-free dash maths
  const ringSvg = (px) => (
    <svg viewBox="0 0 36 36" width={px} height={px} className={cn('-rotate-90', classNames.ring)} aria-hidden="true">
      <circle cx="18" cy="18" r={r} fill="none" stroke="var(--lg-track, rgb(255 255 255 / 0.18))" strokeWidth="3" />
      <circle ref={ring} cx="18" cy="18" r={r} fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" pathLength="1" strokeDasharray="1" style={{ strokeDashoffset: 1 }} />
    </svg>
  );
  const arrow = (
    <svg viewBox="0 0 24 24" width="40%" height="40%" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="absolute">
      <path d="M12 19V5M5 12l7-7 7 7" />
    </svg>
  );

  return (
    <GlassSurface
      {...glass}
      ref={ref}
      as={backToTop ? 'button' : 'div'}
      type={backToTop ? 'button' : undefined}
      onClick={toTop}
      aria-label={backToTop ? labels.backToTop : labels.progress}
      className={cn(
        fixed && `fixed z-50 ${spot}`,
        'flex items-center justify-center border-0 text-(--lg-text) transition-[opacity,translate,scale] duration-300 ease-out',
        backToTop && 'cursor-pointer active:scale-95',
        !visible && 'pointer-events-none translate-y-3 opacity-0',
        appearance === 'ring' ? 'relative rounded-full p-0' : 'gap-2.5 rounded-full py-2 pr-4 pl-2 text-[13px] font-medium',
        appearance === 'ring' ? classNames.ring : classNames.pill,
        className,
      )}
      style={{ ...(appearance === 'ring' ? { width: size, height: size } : null), ...colorVars(glass.colors), ...style }}
      tabIndex={visible ? undefined : -1}
      {...dom}
    >
      {appearance === 'ring' ? (
        <>
          {ringSvg(size - 8)}
          {backToTop && arrow}
        </>
      ) : (
        <>
          <span className="relative grid size-7 place-items-center">
            {ringSvg(28)}
            {backToTop && <span className="absolute grid size-full place-items-center">{arrow}</span>}
          </span>
          {label && <span className="max-w-[24ch] truncate">{label}</span>}
          <span ref={value} className={cn('text-(--lg-muted) tabular-nums', classNames.value)}>
            0%
          </span>
        </>
      )}
    </GlassSurface>
  );
});
