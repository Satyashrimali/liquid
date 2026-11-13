import { useEffect, useLayoutEffect } from 'react';

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

function fit(el, minRows, maxRows) {
  const cs = getComputedStyle(el);
  const line = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.5;
  const pad = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
  el.style.height = 'auto';
  const min = minRows * line + pad;
  const max = maxRows * line + pad;
  const h = Math.min(max, Math.max(min, el.scrollHeight));
  el.style.height = `${h}px`;
  el.style.overflowY = el.scrollHeight > max + 1 ? 'auto' : 'hidden';
}

/**
 * Grow a <textarea> with its content between `minRows` and `maxRows`, then scroll.
 * Re-measures when the text changes and when the textarea's width changes
 * (lines re-wrap on a resize, or after it first gets its real width).
 *
 * @param {import('react').RefObject<HTMLTextAreaElement>} ref
 * @param {string} value the current text
 * @param {{ minRows?: number, maxRows?: number }} [o]
 */
export function useAutoGrow(ref, value, { minRows = 1, maxRows = 10 } = {}) {
  useIsoLayoutEffect(() => {
    if (ref.current) fit(ref.current, minRows, maxRows);
  }, [ref, value, minRows, maxRows]);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === 'undefined') return undefined;
    let width = el.clientWidth;
    const ro = new ResizeObserver(() => {
      if (el.clientWidth === width) return; // our own height changes don't count
      width = el.clientWidth;
      fit(el, minRows, maxRows);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref, minRows, maxRows]);
}
