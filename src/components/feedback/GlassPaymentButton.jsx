import { forwardRef, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { splitGlassProps } from '../../context.js';
import { useControllable } from '../../hooks/useControllable.js';
import { confetti } from '../../lib/confetti.js';
import { cn } from '../../utils';
import { GlassSurface } from '../surfaces/GlassSurface';
import { StatusMark } from './StatusMark';

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export const PAYMENT_BUTTON_LABELS = {
  processing: 'Processing payment',
  success: 'Payment complete',
  error: 'Payment failed',
};

const TINTS = {
  idle: 'color-mix(in srgb, var(--lg-accent) 80%, transparent)',
  processing: 'color-mix(in srgb, var(--lg-accent) 80%, transparent)',
  success: 'color-mix(in srgb, #30d158 85%, transparent)',
  error: 'color-mix(in srgb, #ff453a 85%, transparent)',
};

const HEIGHTS = { sm: 40, md: 50, lg: 58 };

/**
 * The pay button that tells you what happened. Pressed, it shrinks into a
 * spinning glass circle; when the payment goes through it grows back green
 * with a tick drawing itself (and confetti, if you like); when it fails it
 * turns red, shakes, and shows a cross. Then it returns to normal.
 *
 * Automatic: return a Promise from `onPay` (resolve = paid, reject = failed).
 * Controlled: set `status` yourself.
 *
 * @param {ReactNode} children the idle label, e.g. "Pay $49.00"
 * @param {() => Promise<any>} [onPay]
 * @param {'idle'|'processing'|'success'|'error'} [status] / [defaultStatus='idle'] / [onStatusChange]
 * @param {ReactNode} [successText='Paid'] / [errorText='Declined']
 * @param {number} [resetAfter=2600] ms success / error stay before going back to idle (0 = stay)
 * @param {boolean} [morph=true] shrink into a circle while processing
 * @param {boolean} [celebrate=false] confetti on success
 * @param {boolean} [fullWidth=false]
 * @param {'sm'|'md'|'lg'} [size='md']
 * @param {Partial<typeof PAYMENT_BUTTON_LABELS>} [labels] spoken by screen readers
 */
export const GlassPaymentButton = forwardRef(function GlassPaymentButton(props, forwardedRef) {
  const [glass, rest] = splitGlassProps(props);
  const {
    children = 'Pay',
    onPay,
    status: statusProp,
    defaultStatus = 'idle',
    onStatusChange,
    successText = 'Paid',
    errorText = 'Declined',
    resetAfter = 2600,
    morph = true,
    celebrate = false,
    fullWidth = false,
    size = 'md',
    labels: labelsProp,
    disabled,
    className,
    style,
    onClick,
    ...dom
  } = rest;
  const labels = { ...PAYMENT_BUTTON_LABELS, ...labelsProp };
  const [status, setStatus] = useControllable(statusProp, defaultStatus, onStatusChange);
  const h = HEIGHTS[size] ?? HEIGHTS.md;
  const btn = useRef(null);
  const measure = useRef(null);
  const [widths, setWidths] = useState(null);

  const ref = useCallback(
    (node) => {
      btn.current = node;
      if (typeof forwardedRef === 'function') forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    },
    [forwardedRef],
  );

  // Natural width of each state's content, so the button can glide between them.
  useIsoLayoutEffect(() => {
    const box = measure.current;
    if (!box) return undefined;
    const read = () => {
      const [idle, success, error] = [...box.children].map((el) => Math.ceil(el.getBoundingClientRect().width));
      setWidths((w) => (w && w.idle === idle && w.success === success && w.error === error ? w : { idle, success, error }));
    };
    read();
    const ro = new ResizeObserver(read);
    ro.observe(box);
    return () => ro.disconnect();
  }, []);

  // Back to idle after a while (automatic mode).
  useEffect(() => {
    if (statusProp !== undefined || !resetAfter || (status !== 'success' && status !== 'error')) return undefined;
    const t = setTimeout(() => setStatus('idle'), resetAfter);
    return () => clearTimeout(t);
  }, [status, statusProp, resetAfter]); // eslint-disable-line react-hooks/exhaustive-deps

  // Shake on failure, confetti on success.
  const prev = useRef(status);
  useEffect(() => {
    if (prev.current === status) return;
    prev.current = status;
    const el = btn.current;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (status === 'error' && el && !reduce) {
      el.animate?.(
        [{ translate: '0' }, { translate: '-9px' }, { translate: '8px' }, { translate: '-6px' }, { translate: '4px' }, { translate: '0' }],
        { duration: 460, delay: 380, easing: 'cubic-bezier(0.36, 0.07, 0.19, 0.97)' },
      );
    }
    if (status === 'success' && celebrate && el) setTimeout(() => confetti({ element: el, count: 90, spread: 75, velocity: 38 }), 420);
  }, [status, celebrate]);

  const press = (e) => {
    onClick?.(e);
    if (e.defaultPrevented || status === 'processing' || !onPay) return;
    const result = onPay();
    if (statusProp !== undefined || typeof result?.then !== 'function') return;
    setStatus('processing');
    result.then(
      () => setStatus('success'),
      () => setStatus('error'),
    );
  };

  const pad = size === 'sm' ? 18 : size === 'lg' ? 30 : 24;
  const width = fullWidth
    ? status === 'processing' && morph
      ? h
      : '100%'
    : widths
      ? status === 'processing'
        ? morph
          ? h
          : widths.idle + pad * 2
        : (widths[status] ?? widths.idle) + pad * 2
      : undefined;

  const layer = (on, content) => (
    <span
      aria-hidden={!on || undefined}
      className="absolute inset-0 flex items-center justify-center gap-2 whitespace-nowrap transition-[opacity,scale] duration-300 ease-out"
      style={{ opacity: on ? 1 : 0, scale: on ? '1' : '0.7' }}
    >
      {content}
    </span>
  );
  const markSize = Math.round(h * 0.5);

  return (
    <GlassSurface
      {...glass}
      ref={ref}
      as="button"
      type="button"
      disabled={disabled}
      aria-busy={status === 'processing' || undefined}
      aria-label={typeof children === 'string' && status === 'idle' ? undefined : labels[status]}
      tint={glass.tint ?? TINTS[status]}
      radius={h}
      onClick={press}
      className={cn(
        'relative inline-flex cursor-pointer items-center justify-center overflow-hidden border-0 p-0 font-semibold text-white transition-[width,translate] select-none active:translate-y-px disabled:cursor-not-allowed disabled:opacity-50',
        size === 'sm' ? 'text-[14px]' : size === 'lg' ? 'text-[17px]' : 'text-[15.5px]',
        fullWidth && 'mx-auto',
        className,
      )}
      style={{ height: h, width, transitionDuration: '520ms', transitionTimingFunction: 'cubic-bezier(0.65, 0, 0.35, 1)', ...style }}
      {...dom}
    >
      {/* sizes of each state's content */}
      <span ref={measure} aria-hidden="true" className="pointer-events-none invisible absolute top-0 left-0 flex">
        <span className="whitespace-nowrap">{children}</span>
        <span className="flex items-center gap-2 whitespace-nowrap">
          <span style={{ width: markSize }} />
          {successText}
        </span>
        <span className="flex items-center gap-2 whitespace-nowrap">
          <span style={{ width: markSize }} />
          {errorText}
        </span>
      </span>
      {/* the idle label also sizes the button before measuring */}
      <span className="invisible whitespace-nowrap" style={{ padding: `0 ${pad}px` }} aria-hidden="true">
        {widths ? '' : children}
      </span>
      {layer(status === 'idle', children)}
      {layer(status === 'processing', status === 'processing' && <StatusMark status="loading" appearance="minimal" size={markSize} strokeWidth={4} labels={{ loading: labels.processing }} />)}
      {layer(
        status === 'success',
        status === 'success' && (
          <>
            <StatusMark status="success" appearance="minimal" size={markSize} strokeWidth={4.5} color="#fff" burst={false} ripple={false} duration={380} labels={{ success: labels.success }} />
            {successText}
          </>
        ),
      )}
      {layer(
        status === 'error',
        status === 'error' && (
          <>
            <StatusMark status="error" appearance="minimal" size={markSize} strokeWidth={4.5} color="#fff" ripple={false} duration={380} labels={{ error: labels.error }} />
            {errorText}
          </>
        ),
      )}
    </GlassSurface>
  );
});
