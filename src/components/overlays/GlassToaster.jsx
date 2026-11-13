import { forwardRef, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { colorVars, splitGlassProps } from '../../context.js';
import { getServerToasts, getToasts, subscribeToasts, toast } from '../../lib/toast.js';
import { softFill, toneColor } from '../../lib/tones.js';
import { cn } from '../../utils';
import { GlassSurface } from '../surfaces/GlassSurface';

export const TOASTER_LABELS = { region: 'Notifications', dismiss: 'Dismiss' };

// Where the stack sits; top positions put the newest toast on top.
const POSITIONS = {
  'top-left': { cls: 'top-0 left-0 items-start flex-col-reverse', from: '0 -12px' },
  'top-center': { cls: 'top-0 left-1/2 -translate-x-1/2 items-center flex-col-reverse', from: '0 -12px' },
  'top-right': { cls: 'top-0 right-0 items-end flex-col-reverse', from: '0 -12px' },
  'bottom-left': { cls: 'bottom-0 left-0 items-start flex-col', from: '0 12px' },
  'bottom-center': { cls: 'bottom-0 left-1/2 -translate-x-1/2 items-center flex-col', from: '0 12px' },
  'bottom-right': { cls: 'bottom-0 right-0 items-end flex-col', from: '0 12px' },
};

const SIZES = {
  sm: { box: 'gap-2.5 p-2.5 text-[13px]', radius: 14 },
  md: { box: 'gap-3 p-3.5 text-[14px]', radius: 18 },
  lg: { box: 'gap-3.5 p-4 text-[15px]', radius: 22 },
};

const icon = (d) => (
  <svg viewBox="0 0 24 24" width="1.25em" height="1.25em" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);
const TONE_ICONS = {
  positive: icon('M22 11.1V12a10 10 0 1 1-5.9-9.1M22 4 12 14l-3-3'),
  negative: icon('M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM15 9l-6 6M9 9l6 6'),
  warning: icon('M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01'),
  info: icon('M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 16v-4M12 8h.01'),
};
const CLOSE_ICON = (
  <svg viewBox="0 0 24 24" width="0.9em" height="0.9em" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

/**
 * Where toasts appear. Render it once (near the app root), then call
 * `toast('Saved')` from anywhere: `toast.success`, `toast.error`,
 * `toast.warning`, `toast.info`, `toast.dismiss(id)`. Toasts stack, close
 * after `duration`, and pause while the pointer or focus is on them.
 *
 * Toast shape (the argument of toast()): { title, description?, tone?, icon?, action?: { label, onClick },
 *   duration?, dismissible?, id?, className?, style? }
 *
 * @param {'top-left'|'top-center'|'top-right'|'bottom-left'|'bottom-center'|'bottom-right'} [position='bottom-right']
 * @param {number} [duration=4000] ms before a toast closes; Infinity keeps it (a toast's own duration wins)
 * @param {number} [max=4] most toasts shown at once (older ones wait)
 * @param {number} [gap=10] / [offset=16] px between toasts / from the screen edge
 * @param {number|string} [width=360]
 * @param {boolean} [closeButton=true]
 * @param {'sm'|'md'|'lg'} [size='md']
 * @param {(toast, api: { dismiss }) => import('react').ReactNode} [renderToast] replace a toast's content
 * @param {object} [colors] { background, text, muted, accent, field, border }
 * @param {Partial<typeof TOASTER_LABELS>} [labels]
 * @param {{ root?, toast?, icon?, content?, title?, description?, action?, close? }} [classNames]
 * Plus every glass setting, applied to each toast.
 */
export const GlassToaster = forwardRef(function GlassToaster(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const {
    position = 'bottom-right',
    duration = 4000,
    max = 4,
    gap = 10,
    offset = 16,
    width = 360,
    closeButton = true,
    size = 'md',
    renderToast,
    labels,
    classNames = {},
    className,
    style,
    ...dom
  } = rest;

  const all = useSyncExternalStore(subscribeToasts, getToasts, getServerToasts);
  const shown = useMemo(() => all.slice(-max), [all, max]);
  const P = POSITIONS[position] ?? POSITIONS['bottom-right'];
  const S = SIZES[size] ?? SIZES.md;
  const L = { ...TOASTER_LABELS, ...labels };
  const [paused, setPaused] = useState(false);
  const remaining = useRef(new Map()); // toast version → ms left
  const region = useRef(null);

  // Auto-close: each toast counts down only while the stack isn't hovered or focused.
  useEffect(() => {
    if (paused) return undefined;
    const started = Date.now();
    const timers = shown.map((t) => {
      const ms = remaining.current.get(t.version) ?? t.duration ?? duration;
      return Number.isFinite(ms) ? setTimeout(() => toast.dismiss(t.id), ms) : 0;
    });
    return () => {
      timers.forEach(clearTimeout);
      const spent = Date.now() - started;
      const next = new Map();
      for (const t of shown) next.set(t.version, (remaining.current.get(t.version) ?? t.duration ?? duration) - spent);
      remaining.current = next;
    };
  }, [shown, paused, duration]);

  // Top layer, and re-entered for each new toast so it shows above an open modal too.
  const newest = all.at(-1)?.version;
  useEffect(() => {
    const el = region.current;
    if (!el?.showPopover) return;
    if (el.matches(':popover-open')) el.hidePopover();
    el.showPopover();
  }, [newest]);

  // Leaving with focus still inside (e.g. after clicking a toast's button) must not keep it paused.
  const resume = (e) => !e.currentTarget.contains(e.relatedTarget) && setPaused(false);

  return (
    <section
      ref={(el) => {
        region.current = el;
        if (typeof ref === 'function') ref(el);
        else if (ref) ref.current = el;
      }}
      popover="manual"
      aria-label={L.region}
      className={cn('lg-floating pointer-events-none fixed z-[2147483647] flex', P.cls, classNames.root)}
      style={{ ...colorVars(glass.colors), gap, padding: offset, width: `min(${typeof width === 'number' ? `${width}px` : width} + ${offset * 2}px, 100vw)`, '--lg-from': P.from }}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={resume}
      onFocus={() => setPaused(true)}
      onBlur={resume}
    >
      {shown.map((t) => {
        const color = t.tone ? toneColor(t.tone) : undefined;
        const glyph = t.icon ?? TONE_ICONS[t.tone];
        const dismiss = () => toast.dismiss(t.id);
        return (
          <GlassSurface
            key={t.id}
            {...glass}
            radius={glass.radius ?? S.radius}
            role={t.tone === 'negative' ? 'alert' : 'status'}
            className={cn('lg-toast-in pointer-events-auto flex w-full items-start text-(--lg-text)', S.box, className, classNames.toast, t.className)}
            style={{ ...style, ...t.style }}
            {...dom}
          >
            {renderToast ? (
              renderToast(t, { dismiss })
            ) : (
              <>
                {glyph != null && (
                  <span className={cn('flex shrink-0 rounded-full p-1', classNames.icon)} style={{ color, background: color ? softFill(color, 18) : undefined }}>
                    {glyph}
                  </span>
                )}
                <div className={cn('flex min-w-0 flex-1 flex-col gap-0.5 self-center py-0.5', classNames.content)}>
                  {t.title != null && <p className={cn('m-0 leading-snug font-semibold', classNames.title)}>{t.title}</p>}
                  {t.description != null && <p className={cn('m-0 text-[0.93em] leading-snug text-(--lg-muted)', classNames.description)}>{t.description}</p>}
                </div>
                {t.action && (
                  <button
                    type="button"
                    onClick={(e) => {
                      t.action.onClick?.(e);
                      dismiss();
                    }}
                    className={cn(
                      'shrink-0 cursor-pointer self-center rounded-full border-0 bg-(--lg-field) px-3 py-1.5 font-[inherit] text-[0.93em] font-semibold text-inherit',
                      'transition-colors hover:bg-(--lg-active-fill) focus-visible:outline-2 focus-visible:outline-current',
                      classNames.action,
                    )}
                  >
                    {t.action.label}
                  </button>
                )}
                {closeButton && t.dismissible !== false && (
                  <button
                    type="button"
                    aria-label={L.dismiss}
                    onClick={dismiss}
                    className={cn(
                      'grid size-6 shrink-0 cursor-pointer place-items-center rounded-full border-0 bg-transparent p-0 text-inherit opacity-55',
                      'transition-opacity hover:opacity-100 focus-visible:outline-2 focus-visible:outline-current',
                      classNames.close,
                    )}
                  >
                    {CLOSE_ICON}
                  </button>
                )}
              </>
            )}
          </GlassSurface>
        );
      })}
    </section>
  );
});
