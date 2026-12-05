import { forwardRef, useCallback, useEffect, useRef } from 'react';
import { colorVars, splitGlassProps } from '../../context.js';
import { confetti } from '../../lib/confetti.js';
import { cn } from '../../utils';
import { GlassSurface } from '../surfaces/GlassSurface';
import { StatusMark } from './StatusMark';

export const TRANSACTION_LABELS = {
  processing: { title: 'Processing payment', description: 'Hold on — this only takes a moment.' },
  success: { title: 'Payment successful', description: 'A receipt is on its way to your inbox.' },
  error: { title: 'Payment failed', description: 'Your card was declined. You have not been charged.' },
};

/**
 * The screen after "Pay": a glass card that shows the payment processing,
 * then turns into a big drawn tick with the amount and receipt lines sliding
 * in (and confetti), or into a shaking cross with what went wrong and a way to
 * retry. Works for any action — sending, booking, uploading — with your own
 * titles.
 *
 * @param {'processing'|'success'|'error'} [status='processing']
 * @param {number|string} [amount] numbers are formatted with `currency`
 * @param {string} [currency='USD'] / [locale]
 * @param {ReactNode} [title] / [description] override the per-status text
 * @param {{ label, value }[]} [details] receipt lines, shown on success and error
 * @param {ReactNode | ((status) => ReactNode)} [actions] buttons under the card
 * @param {'filled'|'outline'|'glass'} [markAppearance='filled']
 * @param {boolean} [celebrate=true] confetti on success
 * @param {object} [labels] per-status { title, description } defaults
 * @param {{ mark?, title?, amount?, description?, details?, actions? }} [classNames]
 */
export const GlassTransactionStatus = forwardRef(function GlassTransactionStatus(props, forwardedRef) {
  const [glass, rest] = splitGlassProps(props);
  const {
    status = 'processing',
    amount,
    currency = 'USD',
    locale,
    title,
    description,
    details = [],
    actions,
    markAppearance = 'filled',
    celebrate = true,
    labels: labelsProp,
    className,
    classNames = {},
    style,
    ...dom
  } = rest;
  const labels = { ...TRANSACTION_LABELS, ...labelsProp };
  const card = useRef(null);
  const mark = useRef(null);
  const ref = useCallback(
    (node) => {
      card.current = node;
      if (typeof forwardedRef === 'function') forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    },
    [forwardedRef],
  );

  const prev = useRef(status);
  useEffect(() => {
    if (prev.current === status) return undefined;
    prev.current = status;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (status === 'error' && !reduce) {
      card.current?.animate?.([{ translate: '0' }, { translate: '-10px' }, { translate: '9px' }, { translate: '-6px' }, { translate: '3px' }, { translate: '0' }], {
        duration: 500,
        delay: 650,
        easing: 'cubic-bezier(0.36, 0.07, 0.19, 0.97)',
      });
    }
    if (status === 'success' && celebrate) {
      const t = setTimeout(() => confetti({ element: mark.current, count: 140, spread: 100, velocity: 42 }), 700);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [status, celebrate]);

  const text = labels[status] ?? labels.processing;
  const shownAmount = typeof amount === 'number' ? new Intl.NumberFormat(locale, { style: 'currency', currency, currencyDisplay: 'narrowSymbol' }).format(amount) : amount;
  const done = status !== 'processing';
  const rise = (i) => ({ animationDelay: `${500 + i * 70}ms` });

  return (
    <GlassSurface
      {...glass}
      ref={ref}
      radius={glass.radius ?? 28}
      className={cn('flex w-[360px] max-w-full flex-col items-center gap-2 px-7 pt-8 pb-7 text-center', className)}
      style={{ ...colorVars(glass.colors), ...style }}
      {...dom}
    >
      <span ref={mark} className={cn('mb-3', classNames.mark)}>
        <StatusMark {...glass} status={status === 'processing' ? 'loading' : status} appearance={markAppearance} size={76} strokeWidth={3.4} />
      </span>
      <div key={`t-${status}`} className={cn('lg-rise-in text-[20px] font-semibold tracking-tight', classNames.title)}>
        {title ?? text.title}
      </div>
      {shownAmount !== undefined && (
        <div className={cn('text-[34px] leading-none font-semibold tracking-tight tabular-nums transition-opacity duration-500', status === 'error' && 'line-through opacity-50', classNames.amount)}>{shownAmount}</div>
      )}
      <p key={`d-${status}`} className={cn('lg-rise-in m-0 max-w-[30ch] text-[14px] leading-relaxed text-(--lg-muted)', classNames.description)} style={{ animationDelay: '80ms' }}>
        {description ?? text.description}
      </p>
      {status === 'processing' && (
        <div className="mt-3 h-1 w-40 overflow-hidden rounded-full bg-(--lg-track)">
          <div className="lg-progress-sweep h-full w-1/3 rounded-full bg-(--lg-accent)" />
        </div>
      )}
      {done && details.length > 0 && (
        <dl key={`l-${status}`} className={cn('mt-4 mb-0 w-full border-t border-(--lg-divider) pt-4 text-[13.5px]', classNames.details)}>
          {details.map((row, i) => (
            <div key={i} className="lg-rise-in flex justify-between gap-4 py-1" style={rise(i)}>
              <dt className="text-(--lg-muted)">{row.label}</dt>
              <dd className="m-0 text-right font-medium tabular-nums">{row.value}</dd>
            </div>
          ))}
        </dl>
      )}
      {actions && (
        <div key={`a-${status}`} className={cn('lg-rise-in mt-4 flex w-full flex-wrap justify-center gap-2', classNames.actions)} style={rise(details.length)}>
          {typeof actions === 'function' ? actions(status) : actions}
        </div>
      )}
    </GlassSurface>
  );
});
