import { forwardRef, isValidElement, useEffect, useId, useRef } from 'react';
import { colorVars, splitGlassProps, useGlassOptions } from '../../context.js';
import { useControllable } from '../../hooks/useControllable.js';
import { usePopover } from '../../hooks/usePopover.js';
import { withTrigger } from '../../lib/trigger.js';
import { cn } from '../../utils';
import { GlassSurface } from '../surfaces/GlassSurface';

const SIZES = {
  sm: { box: 'px-2 py-1 text-[12px]', radius: 8 },
  md: { box: 'px-2.5 py-1.5 text-[13px]', radius: 10 },
  lg: { box: 'px-3.5 py-2.5 text-[15px]', radius: 14 },
};

/**
 * A short label in a glass bubble, shown while the pointer rests on the
 * trigger or it has keyboard focus. Not for touch: put anything essential in
 * the UI itself. The bubble stays open while the pointer is over it, and
 * Escape hides it.
 *
 * @param {import('react').ReactNode} content what the bubble says
 * @param {import('react').ReactElement} children the trigger (a plain string is wrapped in a focusable span)
 * @param {'top'|'bottom'|'left'|'right'} [placement='top'] optional -start / -end; flips when there's no room
 * @param {number} [offset=8]
 * @param {number} [delay=400] ms of hovering before it shows (keyboard focus shows it at once)
 * @param {number} [closeDelay=100] ms before it hides, so the pointer can move onto it
 * @param {boolean} [arrow=true]
 * @param {boolean} [open] / [defaultOpen] / [onOpenChange] controlled or not
 * @param {boolean} [disabled] never show
 * @param {number|string} [maxWidth=260]
 * @param {'sm'|'md'|'lg'} [size='md']
 * @param {object} [colors] { background, text, muted, border }
 * @param {{ root?, bubble?, arrow? }} [classNames]
 * className / style / other props go to the bubble. Plus every glass setting.
 */
export const GlassTooltip = forwardRef(function GlassTooltip(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const {
    content,
    children,
    placement = 'top',
    offset = 8,
    delay = 400,
    closeDelay = 100,
    arrow = true,
    open,
    defaultOpen = false,
    onOpenChange,
    disabled,
    maxWidth = 260,
    size = 'md',
    id,
    classNames = {},
    className,
    style,
    ...dom
  } = rest;

  const S = SIZES[size] ?? SIZES.md;
  const autoId = useId();
  const tipId = id ?? `${autoId}-tip`;
  const child = isValidElement(children) ? children : <span tabIndex={0}>{children}</span>;
  const anchorId = child.props.id ?? `${autoId}-anchor`;
  const [isOpen, setOpen] = useControllable(open, defaultOpen, onOpenChange);
  const options = useGlassOptions(glass);
  const timer = useRef(0);

  const later = (next, ms) => {
    clearTimeout(timer.current);
    if (ms <= 0) setOpen(next);
    else timer.current = setTimeout(() => setOpen(next), ms);
  };
  useEffect(() => () => clearTimeout(timer.current), []);
  const show = (ms) => !disabled && content != null && later(true, ms);
  const hide = (ms = closeDelay) => later(false, ms);

  const wrap = usePopover({ open: isOpen && !disabled, anchorId, placement, offset, onDismiss: () => hide(0) });

  return (
    <>
      {withTrigger(child, {
        id: anchorId,
        'aria-describedby': [child.props['aria-describedby'], tipId].filter(Boolean).join(' '),
        onPointerEnter: (e) => e.pointerType === 'mouse' && show(delay),
        onPointerLeave: () => hide(),
        onPointerDown: () => hide(0),
        onFocus: (e) => e.target.matches?.(':focus-visible') && show(0),
        onBlur: () => hide(0),
      })}
      <div
        ref={wrap}
        id={tipId}
        popover="manual"
        role="tooltip"
        data-material={options.material === 'solid' ? 'solid' : undefined}
        onPointerEnter={() => clearTimeout(timer.current)}
        onPointerLeave={() => hide()}
        className={cn('lg-floating', classNames.root)}
        style={{ ...colorVars(glass.colors), '--lg-tint': options.tint ?? options.colors?.background, '--lg-blur': `${options.blur}px` }}
      >
        <GlassSurface
          ref={ref}
          shadow={0.35}
          thickness={8}
          refraction={30}
          {...glass}
          radius={glass.radius ?? S.radius}
          className={cn('lg-pop-in leading-snug font-medium text-(--lg-text)', S.box, className, classNames.bubble)}
          style={{ maxWidth, ...style }}
          {...dom}
        >
          {content}
        </GlassSurface>
        {arrow && <span aria-hidden="true" className={cn('lg-arrow', classNames.arrow)} />}
      </div>
    </>
  );
});
