import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

/**
 * Shared behaviour for "pick one" glass controls (segmented control, tab bar):
 *  - a thumb that springs to the selected item and stretches like a droplet
 *  - press anywhere and SLIDE: the thumb turns to glass, follows the pointer,
 *    and selects the item it's over when you let go (like iOS 26)
 *  - arrow keys / Home / End
 *
 * Items are any elements inside the root marked with `data-lg-option`.
 */
export function useSlidingSelection({ items, value, onChange }) {
  const rootRef = useRef(null);
  const thumbRef = useRef(null);
  const drag = useRef(null);
  const suppressClick = useRef(false);
  const prevValue = useRef(value);
  const [ready, setReady] = useState(false);
  const [dragging, setDragging] = useState(false);

  const options = () => [...(rootRef.current?.querySelectorAll('[data-lg-option]') ?? [])];

  const place = (el) => {
    const root = rootRef.current;
    if (!root || !el) return;
    root.style.setProperty('--lg-thumb-x', `${el.offsetLeft}px`);
    root.style.setProperty('--lg-thumb-w', `${el.offsetWidth}px`);
  };

  const snap = useCallback(() => {
    const i = items.findIndex((o) => o.value === value);
    place(options()[i]);
  }, [items, value]);

  const snapRef = useRef(snap);
  snapRef.current = snap;

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    snap();
    const ro = new ResizeObserver(() => snapRef.current());
    ro.observe(root);
    return () => ro.disconnect();
  }, [snap]);

  // Enable transitions after the first placement so the thumb doesn't slide in on mount.
  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // Droplet stretch when the selection changes by click/keyboard.
  useEffect(() => {
    if (prevValue.current === value) return;
    prevValue.current = value;
    if (drag.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    thumbRef.current?.animate(
      [{ scale: '1 1' }, { scale: '1.2 0.84', offset: 0.35 }, { scale: '1 1' }],
      { duration: 560, easing: 'cubic-bezier(0.3, 0.7, 0.4, 1)' },
    );
  }, [value]);

  const select = (i) => {
    const v = items[i]?.value;
    if (v !== undefined && v !== value) onChange?.(v);
  };

  const onKeyDown = (e) => {
    const n = items.length;
    const i = items.findIndex((o) => o.value === value);
    let next;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % n;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + n) % n;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = n - 1;
    else return;
    e.preventDefault();
    select(next);
    options()[next]?.focus();
  };

  const onPointerDown = (e) => {
    if (e.button !== 0) return;
    suppressClick.current = false;
    drag.current = { x0: e.clientX, id: e.pointerId, moved: false, hover: -1 };
  };

  const onPointerMove = (e) => {
    const d = drag.current;
    const root = rootRef.current;
    if (!d || !root) return;
    if (!d.moved) {
      if (Math.abs(e.clientX - d.x0) < 4) return;
      d.moved = true;
      root.setPointerCapture?.(d.id);
      setDragging(true);
    }
    const opts = options();
    if (!opts.length) return;
    const x = e.clientX - root.getBoundingClientRect().left;
    let best = 0;
    let bestDist = Infinity;
    opts.forEach((o, i) => {
      const dist = Math.abs(o.offsetLeft + o.offsetWidth / 2 - x);
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    });
    const w = opts[best].offsetWidth;
    const last = opts[opts.length - 1];
    const left = clamp(x - w / 2, opts[0].offsetLeft, last.offsetLeft + last.offsetWidth - w);
    root.style.setProperty('--lg-thumb-x', `${left}px`);
    root.style.setProperty('--lg-thumb-w', `${w}px`);
    d.hover = best;
  };

  const onPointerEnd = () => {
    const d = drag.current;
    drag.current = null;
    if (!d?.moved) return;
    setDragging(false);
    suppressClick.current = true; // the release shouldn't also count as a click
    select(d.hover);
    requestAnimationFrame(() => snapRef.current()); // settle onto the (possibly new) item
  };

  const optionProps = (i) => ({
    'data-lg-option': '',
    onClick: () => {
      if (suppressClick.current) {
        suppressClick.current = false;
        return;
      }
      select(i);
    },
  });

  return {
    rootRef,
    thumbRef,
    ready,
    dragging,
    rootHandlers: { onKeyDown, onPointerDown, onPointerMove, onPointerUp: onPointerEnd, onPointerCancel: onPointerEnd },
    optionProps,
  };
}
