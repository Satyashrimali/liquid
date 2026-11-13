import { forwardRef, useEffect, useLayoutEffect, useRef } from 'react';
import { cn } from '../../utils';

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const EASINGS = {
  out: (t) => 1 - (1 - t) ** 3,
  inOut: (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2),
  linear: (t) => t,
};

const decimalsOf = (n) => (Number.isInteger(n) ? 0 : Math.min(4, String(n).split('.')[1]?.length ?? 0));

/**
 * A number that counts up to its value: on first sight (when it scrolls into
 * view) and again every time the value changes. Screen readers get the final
 * value only. Reduce Motion shows the value straight away.
 *
 * @param {number} value
 * @param {number} [from=0] where the first count starts
 * @param {number} [duration=1200] ms
 * @param {'out'|'inOut'|'linear'|((t: number) => number)} [easing='out']
 * @param {number} [decimals] digits after the point (default: as many as `value` has)
 * @param {(n: number) => string} [format] custom text for each frame, e.g. n => `$${n.toFixed(2)}`
 * @param {Intl.NumberFormatOptions} [formatOptions] used when there is no `format` (grouping, currency, percent…)
 * @param {string} [locale] for the default formatting
 * @param {import('react').ReactNode} [prefix] / [suffix] around the number ('$', '%', ' ms')
 * @param {boolean} [startOnView=true] wait until it is on screen before the first count
 * @param {boolean} [animateOnChange=true] count from the old value to a new one
 * @param {import('react').ElementType} [as='span']
 * @param {{ number?, prefix?, suffix? }} [classNames]
 */
export const AnimatedNumber = forwardRef(function AnimatedNumber(
  {
    value,
    from = 0,
    duration = 1200,
    easing = 'out',
    decimals,
    format,
    formatOptions,
    locale,
    prefix,
    suffix,
    startOnView = true,
    animateOnChange = true,
    as: Tag = 'span',
    classNames = {},
    className,
    ...rest
  },
  ref,
) {
  const digits = decimals ?? decimalsOf(value);
  // formatOptions (currency, percent, compact) bring their own digits unless `decimals` is set.
  const fraction = decimals != null || !formatOptions ? { minimumFractionDigits: digits, maximumFractionDigits: digits } : null;
  const text = (n) => (format ? format(n) : new Intl.NumberFormat(locale, { ...fraction, ...formatOptions }).format(n));
  const out = useRef(null);
  const shownValue = useRef(null); // number currently on screen, null before the first count
  const latest = useRef(null);
  latest.current = { text, duration, easing };

  useIsoLayoutEffect(() => {
    const el = out.current;
    if (!el || typeof value !== 'number') return undefined;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const first = shownValue.current === null;
    const start = shownValue.current ?? from;
    const draw = (n) => {
      shownValue.current = n;
      el.textContent = latest.current.text(n);
    };
    if (reduce || (!first && !animateOnChange) || start === value) {
      draw(value);
      return undefined;
    }

    let raf = 0;
    let waiting = false;
    const run = () => {
      waiting = false;
      const { duration: ms, easing: e } = latest.current;
      const ease = typeof e === 'function' ? e : (EASINGS[e] ?? EASINGS.out);
      const t0 = performance.now();
      const frame = (now) => {
        const t = Math.min(1, (now - t0) / ms);
        draw(t < 1 ? start + (value - start) * ease(t) : value);
        if (t < 1) raf = requestAnimationFrame(frame);
      };
      raf = requestAnimationFrame(frame);
    };

    draw(start);
    let io;
    if (first && startOnView && typeof IntersectionObserver !== 'undefined') {
      waiting = true;
      io = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        run();
      });
      io.observe(el);
    } else run();
    return () => {
      cancelAnimationFrame(raf);
      io?.disconnect();
      if (waiting) shownValue.current = null; // never started: the next run is still the first
    };
  }, [value]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <Tag ref={ref} className={cn('tabular-nums', className)} {...rest}>
      {prefix != null && (
        <span aria-hidden="true" className={classNames.prefix}>
          {prefix}
        </span>
      )}
      {/* The server render (and screen readers) get the final value. */}
      <span ref={out} aria-hidden="true" className={classNames.number}>
        {typeof value === 'number' ? text(value) : value}
      </span>
      {suffix != null && (
        <span aria-hidden="true" className={classNames.suffix}>
          {suffix}
        </span>
      )}
      <span className="sr-only">
        {prefix}
        {typeof value === 'number' ? text(value) : value}
        {suffix}
      </span>
    </Tag>
  );
});
