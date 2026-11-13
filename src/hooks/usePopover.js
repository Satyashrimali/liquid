import { useEffect, useLayoutEffect, useRef } from 'react';

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;
const OPPOSITE = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' };
const EDGE = 8; // keep this far from the viewport edges
const openStack = []; // open floating elements, newest last: Escape closes only the top one

/**
 * Place a floating element next to an anchor, inside the viewport. Flips to the
 * opposite side when the preferred side is too small and the other is bigger.
 * Writes left / top, `data-side`, and the CSS variables --lg-arrow (px along the
 * edge facing the anchor, for an arrow) and --lg-available-height.
 *
 * @param {Element} anchor
 * @param {HTMLElement} el
 * @param {string} [placement='bottom'] side[-align]: 'bottom', 'top-start', 'right-end'…
 * @param {number} [offset=8] gap to the anchor in px
 * @param {boolean} [matchWidth] at least as wide as the anchor
 * @returns {'top'|'bottom'|'left'|'right'} the side used
 */
export function placeFloating(anchor, el, placement = 'bottom', offset = 8, matchWidth = false) {
  const a = anchor.getBoundingClientRect();
  if (matchWidth) el.style.minWidth = `${a.width}px`;
  const f = el.getBoundingClientRect();
  const vw = document.documentElement.clientWidth;
  const vh = document.documentElement.clientHeight;
  let [side, align = 'center'] = placement.split('-');
  const vertical = side === 'top' || side === 'bottom';
  const room = { top: a.top - EDGE, bottom: vh - a.bottom - EDGE, left: a.left - EDGE, right: vw - a.right - EDGE };
  if (room[side] < (vertical ? f.height : f.width) + offset && room[OPPOSITE[side]] > room[side]) side = OPPOSITE[side];

  let x;
  let y;
  if (vertical) {
    y = side === 'top' ? a.top - offset - f.height : a.bottom + offset;
    x = align === 'start' ? a.left : align === 'end' ? a.right - f.width : a.left + (a.width - f.width) / 2;
  } else {
    x = side === 'left' ? a.left - offset - f.width : a.right + offset;
    y = align === 'start' ? a.top : align === 'end' ? a.bottom - f.height : a.top + (a.height - f.height) / 2;
  }
  x = Math.max(EDGE, Math.min(x, vw - f.width - EDGE));
  y = Math.max(EDGE, Math.min(y, vh - f.height - EDGE));

  el.style.left = `${Math.round(x)}px`;
  el.style.top = `${Math.round(y)}px`;
  el.style.setProperty('--lg-arrow', `${Math.round(vertical ? a.left + a.width / 2 - x : a.top + a.height / 2 - y)}px`);
  el.style.setProperty('--lg-available-height', `${Math.max(0, Math.round(room[side] - offset))}px`);
  el.dataset.side = side;
  return side;
}

/**
 * The engine behind popovers, menus, select lists and tooltips. While `open`,
 * shows the returned ref's element (a `popover="manual"` element) in the top
 * layer, keeps it placed next to the element whose id is `anchorId`, and calls
 * `onDismiss('escape' | 'outside')` on Escape or a press outside both.
 *
 * @returns {import('react').RefObject<HTMLElement>}
 */
export function usePopover({ open, anchorId, placement, offset, matchWidth, dismiss = true, onDismiss }) {
  const ref = useRef(null);
  const latest = useRef(null);
  latest.current = { anchorId, placement, offset, matchWidth, onDismiss };

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!open || !el) return undefined;
    const opts = () => latest.current;
    const anchor = () => document.getElementById(opts().anchorId);
    const update = () => {
      const a = anchor();
      if (a) placeFloating(a, el, opts().placement, opts().offset, opts().matchWidth);
    };

    if (el.showPopover && !el.matches(':popover-open')) el.showPopover();
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    if (anchor()) ro.observe(anchor());
    window.addEventListener('resize', update);
    window.addEventListener('scroll', update, { capture: true, passive: true });
    openStack.push(el);

    const onKeyDown = (e) => {
      if (e.key !== 'Escape' || e.defaultPrevented || openStack.at(-1) !== el) return;
      e.preventDefault(); // also keeps an open <dialog> underneath from closing
      opts().onDismiss?.('escape');
    };
    const onPointerDown = (e) => {
      if (el.contains(e.target) || anchor()?.contains(e.target)) return;
      // A press in a panel opened from this one (a select inside a popover) is inside too.
      if (openStack.slice(openStack.indexOf(el) + 1).some((x) => x.contains(e.target))) return;
      opts().onDismiss?.('outside');
    };
    if (dismiss) {
      document.addEventListener('keydown', onKeyDown);
      document.addEventListener('pointerdown', onPointerDown);
    }

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', update, { capture: true });
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
      openStack.splice(openStack.indexOf(el), 1);
      if (el.hidePopover && el.matches(':popover-open')) el.hidePopover();
    };
  }, [open, dismiss]);

  return ref;
}
