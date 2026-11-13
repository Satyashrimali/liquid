import { forwardRef, useEffect, useId } from 'react';
import { colorVars, splitGlassProps } from '../../context.js';
import { useControllable } from '../../hooks/useControllable.js';
import { usePopover } from '../../hooks/usePopover.js';
import { FOCUSABLE, withTrigger } from '../../lib/trigger.js';
import { cn } from '../../utils';
import { GlassSurface } from '../surfaces/GlassSurface';

/**
 * A glass panel that opens next to a trigger: filters, share sheets, a mini
 * form, profile cards. Click the trigger to toggle; Escape or a press outside
 * closes it and focus goes back to the trigger. Shown in the top layer, so
 * no parent can clip it.
 *
 * @param {import('react').ReactElement} trigger the element that opens it, e.g. <GlassButton>Filters</GlassButton>
 * @param {import('react').ReactNode | ((api: { close: () => void }) => import('react').ReactNode)} children panel content
 * @param {boolean} [open] / [defaultOpen] / [onOpenChange] controlled or not
 * @param {string} [placement='bottom-start'] side (top, bottom, left, right) + optional -start / -end. Flips when there's no room
 * @param {number} [offset=8] gap to the trigger in px
 * @param {boolean} [matchWidth] at least as wide as the trigger
 * @param {boolean} [dismissible=true] close on Escape and on a press outside
 * @param {boolean} [autoFocus=true] move focus into the panel when it opens
 * @param {string} [role='dialog'] ARIA role of the panel
 * @param {number|string} [width] panel width (default: fits the content)
 * @param {object} [colors] { background, text, muted, accent, hover, divider, border }
 * @param {{ root?, panel? }} [classNames] root = the positioned wrapper
 * className / style / ref / other props go to the glass panel. Plus every glass setting (radius defaults to 20).
 */
export const GlassPopover = forwardRef(function GlassPopover(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const {
    trigger,
    children,
    open,
    defaultOpen = false,
    onOpenChange,
    placement = 'bottom-start',
    offset = 8,
    matchWidth = false,
    dismissible = true,
    autoFocus = true,
    role = 'dialog',
    width,
    id,
    classNames = {},
    className,
    style,
    ...dom
  } = rest;

  const autoId = useId();
  const anchorId = trigger?.props?.id ?? `${autoId}-trigger`;
  const panelId = id ?? `${autoId}-panel`;
  const [isOpen, setOpen] = useControllable(open, defaultOpen, onOpenChange);
  const focusTrigger = () => document.getElementById(anchorId)?.focus();

  const wrap = usePopover({
    open: isOpen,
    anchorId,
    placement,
    offset,
    matchWidth,
    dismiss: dismissible,
    onDismiss: (reason) => {
      setOpen(false);
      if (reason === 'escape') focusTrigger();
    },
  });

  // Focus the first control inside (or the panel itself), like a dialog.
  useEffect(() => {
    if (!isOpen || !autoFocus) return;
    const el = wrap.current;
    (el?.querySelector(FOCUSABLE) ?? el)?.focus({ preventScroll: true });
  }, [isOpen, autoFocus, wrap]);

  const close = () => {
    setOpen(false);
    focusTrigger();
  };

  return (
    <>
      {withTrigger(trigger, {
        id: anchorId,
        'aria-haspopup': role === 'dialog' ? 'dialog' : role,
        'aria-expanded': isOpen,
        'aria-controls': panelId,
        onClick: () => setOpen((o) => !o),
      })}
      <div
        ref={wrap}
        id={panelId}
        popover="manual"
        role={role}
        tabIndex={-1}
        className={cn('lg-floating outline-none', classNames.root)}
        style={colorVars(glass.colors)}
      >
        <GlassSurface
          ref={ref}
          {...glass}
          radius={glass.radius ?? 20}
          className={cn('lg-pop-in p-3 text-(--lg-text)', className, classNames.panel)}
          style={{ width, maxWidth: 'calc(100vw - 16px)', ...style }}
          {...dom}
        >
          {typeof children === 'function' ? children({ close }) : children}
        </GlassSurface>
      </div>
    </>
  );
});
