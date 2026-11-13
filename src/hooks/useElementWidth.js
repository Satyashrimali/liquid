import { useCallback, useEffect, useState } from 'react';

/**
 * Width of an element in px, kept up to date with a ResizeObserver. Use it to
 * switch layouts on the space a component actually has (inside a modal, a
 * split pane…) rather than on the viewport.
 *
 * @returns {[(el: Element | null) => void, number | null]} a callback ref, and the width (null until measured)
 */
export function useElementWidth() {
  const [el, setEl] = useState(null);
  const [width, setWidth] = useState(null);
  const ref = useCallback((node) => setEl(node), []);

  useEffect(() => {
    if (!el) return undefined;
    setWidth(el.getBoundingClientRect().width);
    if (typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, [el]);

  return [ref, width];
}
