import { forwardRef, useEffect, useRef, useState } from 'react';
import { splitGlassProps } from '../../context.js';
import { useLiquidGlass } from '../../hooks/useLiquidGlass';
import { useMagnetic } from '../../hooks/useMagnetic.js';
import { cn } from '../../utils';

const sizes = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-[15px]',
  lg: 'h-13 px-7 text-base',
  xl: 'h-16 px-9 text-lg',
};

const base = [
  'glass [--lg-radius:9999px] inline-flex items-center justify-center gap-2',
  'appearance-none border-0 no-underline font-[inherit] font-semibold leading-none cursor-pointer select-none whitespace-nowrap',
  // Apple's interactive glass swells under the finger and springs back
  'transition-[scale,translate,background-color,color] duration-500 ease-(--lg-spring)',
  'hover:scale-[1.03] active:scale-[1.08] active:duration-150',
  'focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-(--lg-text)',
  'disabled:pointer-events-none disabled:opacity-45 aria-busy:pointer-events-none',
  'motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:active:scale-100',
].join(' ');

/** Read by screen readers when the state changes. */
export const BUTTON_LABELS = { loading: 'Loading', success: 'Done', error: 'Something went wrong' };

const icon = (path, extra) => (
  <svg viewBox="0 0 24 24" width="1.15em" height="1.15em" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...extra}>
    {path}
  </svg>
);
const STATE_ICONS = {
  loading: icon(<path d="M12 3a9 9 0 1 0 9 9" />, { className: 'animate-spin motion-reduce:animate-[spin_3s_linear_infinite]' }),
  success: icon(<path d="m5 12.5 4.5 4.5L19 7.5" />),
  error: icon(<path d="M7 7l10 10M17 7 7 17" />),
};
const STATE_TINTS = {
  success: 'color-mix(in srgb, var(--lg-positive) 78%, transparent)',
  error: 'color-mix(in srgb, var(--lg-negative) 78%, transparent)',
};

/**
 * Capsule glass button. Swells under the pointer and springs back.
 *
 * Magnetic: `magnetic` makes it lean toward the pointer as it comes near.
 * Stateful: `state` shows loading / success / error in place (width doesn't
 * jump). Leave `state` unset and return a Promise from onClick to get it
 * automatically: loading while it runs, then success or error, then back.
 *
 * @param {'sm' | 'md' | 'lg' | 'xl'} [size='md']
 * @param {boolean} [prominent] stained with the accent colour — reserve for the primary action
 * @param {boolean | number} [magnetic] lean toward the pointer; a number is the strength (0–1, default 0.3)
 * @param {number} [magneticRange=60] px around the button where the pull starts
 * @param {'idle'|'loading'|'success'|'error'} [state] controlled state; omit for the automatic Promise mode
 * @param {(state) => void} [onStateChange]
 * @param {number} [stateDuration=1600] ms success / error stay before the automatic mode returns to idle
 * @param {{ loading?, success?, error? }} [stateContent] replace what each state shows (default: spinner, check, cross)
 * @param {boolean} [stateTint=true] success turns green and error red
 * @param {Partial<typeof BUTTON_LABELS>} [labels] spoken by screen readers on each state
 * @param {import('react').ElementType} [as] render as another element or component (default 'button', or 'a' when href is set)
 */
export const GlassButton = forwardRef(function GlassButton(props, forwardedRef) {
  const [
    glass,
    {
      size = 'md',
      prominent,
      magnetic,
      magneticRange = 60,
      state: stateProp,
      onStateChange,
      stateDuration = 1600,
      stateContent,
      stateTint = true,
      labels,
      as,
      href,
      type,
      className,
      style,
      children,
      onClick,
      onPointerMove,
      onPointerLeave,
      ...rest
    },
  ] = splitGlassProps(props);

  const [autoState, setAutoState] = useState('idle');
  const state = stateProp ?? autoState;
  const alive = useRef(true);
  const node = useRef(null);
  const L = { ...BUTTON_LABELS, ...labels };

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  const setState = (next) => {
    if (!alive.current) return;
    setAutoState(next);
    onStateChange?.(next);
  };

  // Automatic mode: success / error show for a moment, then back to idle.
  useEffect(() => {
    if (stateProp !== undefined || (autoState !== 'success' && autoState !== 'error')) return undefined;
    const t = setTimeout(() => setState('idle'), stateDuration);
    return () => clearTimeout(t);
  }, [autoState, stateProp, stateDuration]); // eslint-disable-line react-hooks/exhaustive-deps

  useMagnetic(node, { enabled: !!magnetic, strength: typeof magnetic === 'number' ? magnetic : 0.3, range: magneticRange });

  const tint = glass.tint ?? (stateTint && STATE_TINTS[state]) ?? (prominent ? 'color-mix(in srgb, var(--lg-accent) 78%, transparent)' : undefined);
  const g = useLiquidGlass({ ...glass, tint, onPointerMove, onPointerLeave }, forwardedRef);
  const Component = as ?? (href ? 'a' : 'button');
  const busy = state !== 'idle';

  return (
    <Component
      ref={(el) => {
        node.current = el;
        g.ref(el);
      }}
      href={href}
      type={Component === 'button' ? (type ?? 'button') : type}
      aria-busy={state === 'loading' || undefined}
      className={cn(base, sizes[size], (prominent || (stateTint && STATE_TINTS[state])) && 'text-(--lg-on-accent)', className)}
      style={{ ...g.style, ...style }}
      {...g.dataProps}
      {...g.handlers}
      {...rest}
      onClick={(e) => {
        if (state === 'loading') return; // Enter / Space while busy
        const result = onClick?.(e);
        if (stateProp === undefined && typeof result?.then === 'function') {
          setState('loading');
          result.then(
            () => setState('success'),
            () => setState('error'),
          );
        }
      }}
    >
      {g.filter}
      {busy ? (
        // Both stacked in one grid cell: the button keeps the width of the wider one.
        <span className="grid place-items-center [&>*]:[grid-area:1/1]">
          <span className="invisible inline-flex items-center gap-2" aria-hidden="true">
            {children}
          </span>
          <span className="inline-flex items-center gap-2">{stateContent?.[state] ?? STATE_ICONS[state]}</span>
        </span>
      ) : (
        children
      )}
      {(stateProp !== undefined || busy) && (
        <span role="status" className="sr-only">
          {busy ? L[state] : ''}
        </span>
      )}
    </Component>
  );
});
