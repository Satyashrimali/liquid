import { forwardRef, useEffect, useId, useRef } from 'react';
import { colorVars, splitGlassProps } from '../../context.js';
import { useControllable } from '../../hooks/useControllable.js';
import { withTrigger } from '../../lib/trigger.js';
import { cn } from '../../utils';
import { GlassSurface } from '../surfaces/GlassSurface';

const SIZES = {
  sm: { width: 400, panel: 'gap-4 p-5', title: 'text-[17px]', description: 'text-[13px]' },
  md: { width: 520, panel: 'gap-5 p-6', title: 'text-[20px]', description: 'text-[14px]' },
  lg: { width: 720, panel: 'gap-6 p-8', title: 'text-[24px]', description: 'text-[15px]' },
  full: { width: 'calc(100vw - 1rem)', panel: 'gap-6 p-8', title: 'text-[24px]', description: 'text-[15px]' },
};

export const MODAL_LABELS = { close: 'Close' };

const TEXT_FIELD = 'input:not([type=hidden]):not([type=checkbox]):not([type=radio]):not([disabled]):not([readonly]), textarea:not([disabled]):not([readonly]), [contenteditable="true"]';

const CLOSE_ICON = (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

/**
 * Modal dialog on glass over a dimmed, blurred page. Built on the native
 * <dialog>: focus moves inside and stays there, the page behind is inert and
 * doesn't scroll, Escape closes, focus returns to the trigger. Set
 * `placement` to 'bottom', 'left' or 'right' for a sheet / drawer.
 *
 * @param {boolean} [open] / [defaultOpen] / [onOpenChange] controlled or not
 * @param {import('react').ReactElement} [trigger] element that opens it, e.g. <GlassButton>Delete…</GlassButton>
 * @param {import('react').ReactNode} [title] / [description] heading and supporting text (also the dialog's accessible name / description)
 * @param {import('react').ReactNode | ((api: { close }) => import('react').ReactNode)} [children] body (scrolls when tall)
 * @param {import('react').ReactNode | ((api: { close }) => import('react').ReactNode)} [footer] actions row, e.g. Cancel + Confirm
 * @param {'center'|'top'|'bottom'|'left'|'right'} [placement='center'] bottom = sheet, left / right = drawer
 * @param {'sm'|'md'|'lg'|'full'} [size='md'] padding, type and default width
 * @param {number|string} [width] overrides the size's width
 * @param {boolean} [closeButton=true] × in the corner
 * @param {boolean} [dismissible=true] Escape and a press on the backdrop close it
 * @param {string | import('react').RefObject | null} [initialFocus] what gets focus on open: a selector or a ref.
 *   Default: the first text field inside (so a form is ready to type in), else the browser's choice. null = the browser's choice.
 * @param {object} [colors] { background, text, muted, accent, divider, border, overlay (the dim behind) }
 * @param {Partial<typeof MODAL_LABELS>} [labels]
 * @param {{ dialog?, panel?, header?, title?, description?, close?, body?, footer? }} [classNames]
 *   dialog takes Tailwind backdrop: classes, e.g. 'backdrop:bg-black/60'
 * className / style / other props go to the glass panel; ref to the <dialog>. Plus every glass setting (radius defaults to 28).
 */
export const GlassModal = forwardRef(function GlassModal(props, forwardedRef) {
  const [glass, rest] = splitGlassProps(props);
  const {
    open,
    defaultOpen = false,
    onOpenChange,
    trigger,
    title,
    description,
    children,
    footer,
    placement = 'center',
    size = 'md',
    width,
    closeButton = true,
    dismissible = true,
    initialFocus,
    labels,
    classNames = {},
    className,
    style,
    ...dom
  } = rest;

  const S = SIZES[size] ?? SIZES.md;
  const L = { ...MODAL_LABELS, ...labels };
  const id = useId();
  const dialog = useRef(null);
  const [isOpen, setOpen] = useControllable(open, defaultOpen, onOpenChange);
  const close = () => setOpen(false);

  useEffect(() => {
    const el = dialog.current;
    if (!el?.showModal) return;
    if (isOpen && !el.open) {
      el.showModal();
      // The browser focuses the first focusable element (often the × button). Prefer what the
      // caller asked for, else the first text field, so a form dialog is ready to type in.
      const target =
        typeof initialFocus === 'string'
          ? el.querySelector(initialFocus)
          : initialFocus?.current ?? (initialFocus === undefined ? el.querySelector(TEXT_FIELD) : null);
      target?.focus();
    }
    if (!isOpen && el.open) el.close();
  }, [isOpen]); // eslint-disable-line react-hooks/exhaustive-deps

  const setRef = (el) => {
    dialog.current = el;
    if (typeof forwardedRef === 'function') forwardedRef(el);
    else if (forwardedRef) forwardedRef.current = el;
  };

  const sideways = placement === 'left' || placement === 'right';
  const call = (slot) => (typeof slot === 'function' ? slot({ close }) : slot);

  return (
    <>
      {withTrigger(trigger, { 'aria-haspopup': 'dialog', 'aria-expanded': isOpen, onClick: () => setOpen(true) })}
      <dialog
        ref={setRef}
        data-placement={placement}
        aria-labelledby={title != null ? `${id}-title` : undefined}
        aria-describedby={description != null ? `${id}-desc` : undefined}
        className={cn('lg-dialog', classNames.dialog)}
        style={{ ...colorVars(glass.colors), '--lg-dialog-w': typeof (width ?? S.width) === 'number' ? `${width ?? S.width}px` : (width ?? S.width) }}
        onCancel={(e) => !dismissible && e.preventDefault()}
        onClose={close}
        // A press on the backdrop (it targets the <dialog> itself) closes. On press, not click, so a
        // text selection dragged out of the panel doesn't close it.
        onPointerDown={(e) => dismissible && e.target === e.currentTarget && close()}
      >
        <GlassSurface
          {...glass}
          radius={glass.radius ?? 28}
          className={cn('flex min-h-0 flex-1 flex-col text-(--lg-text)', sideways && 'h-full', S.panel, className, classNames.panel)}
          style={style}
          {...dom}
        >
          {(title != null || description != null || closeButton) && (
            <header className={cn('flex items-start gap-4', classNames.header)}>
              <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                {title != null && (
                  <h2 id={`${id}-title`} className={cn('m-0 leading-tight font-semibold tracking-tight', S.title, classNames.title)}>
                    {title}
                  </h2>
                )}
                {description != null && (
                  <p id={`${id}-desc`} className={cn('m-0 leading-relaxed text-(--lg-muted)', S.description, classNames.description)}>
                    {description}
                  </p>
                )}
              </div>
              {closeButton && (
                <button
                  type="button"
                  aria-label={L.close}
                  onClick={close}
                  className={cn(
                    '-mt-1 -mr-1 grid size-8 shrink-0 cursor-pointer appearance-none place-items-center rounded-full border-0 bg-(--lg-field) p-0 text-[15px] text-inherit',
                    'opacity-75 transition-opacity hover:opacity-100 focus-visible:outline-2 focus-visible:outline-current',
                    classNames.close,
                  )}
                >
                  {CLOSE_ICON}
                </button>
              )}
            </header>
          )}
          {children != null && <div className={cn('-mx-1 min-h-0 flex-1 overflow-y-auto px-1 text-[15px] leading-relaxed', classNames.body)}>{call(children)}</div>}
          {footer != null && <footer className={cn('flex flex-wrap items-center justify-end gap-2.5', classNames.footer)}>{call(footer)}</footer>}
        </GlassSurface>
      </dialog>
    </>
  );
});
