import { useEffect, useRef } from 'react';
import { measureScroll, resolveContainer } from '../lib/scroll.js';

/**
 * Calls `onScroll(info)` whenever the element moves in its scroll area: on
 * scroll, on resize, and once on mount. At most once per animation frame, and
 * without re-rendering — write styles directly, or set state only when a value
 * you care about changes.
 *
 * `info` is measureScroll(): { top, height, vh, vw, cover, contain }.
 *
 * @param {import('react').RefObject<Element>} ref the element to track
 * @param {(info: ReturnType<typeof measureScroll>) => void} onScroll
 * @param {{ scrollContainer?: import('react').RefObject<Element> | Element | null, enabled?: boolean }} [options]
 */
export function useScrollProgress(ref, onScroll, { scrollContainer, enabled = true } = {}) {
  const cb = useRef(onScroll);
  cb.current = onScroll;

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return undefined;
    const el = ref.current;
    if (!el) return undefined;
    const container = resolveContainer(scrollContainer);
    const target = container ?? window;
    let frame = 0;
    const update = () => {
      frame = 0;
      cb.current(measureScroll(el, container));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    target.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(schedule) : null;
    ro?.observe(el);
    if (container) ro?.observe(container);
    return () => {
      cancelAnimationFrame(frame);
      target.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      ro?.disconnect();
    };
  }, [ref, scrollContainer, enabled]);
}
