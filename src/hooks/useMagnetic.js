import { useEffect } from 'react';

/**
 * Pulls an element toward the pointer while the pointer is over it or within
 * `range` px of its edge, and lets it spring back when the pointer leaves.
 * Writes the CSS `translate` property, so give the element a transition on
 * `translate` for the springy lag. Mouse and pen only; off with Reduce Motion.
 *
 * @param {import('react').RefObject<HTMLElement>} ref
 * @param {{ enabled?: boolean, strength?: number, range?: number }} options
 *   strength: share of the pointer's distance from the centre the element follows (0–1, default 0.3)
 *   range: px around the element where the pull starts (default 60)
 */
export function useMagnetic(ref, { enabled = true, strength = 0.3, range = 60 } = {}) {
  useEffect(() => {
    const el = ref.current;
    if (!enabled || !el || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf = 0;
    let pulled = false;
    const onMove = (e) => {
      if (e.pointerType === 'touch') return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        // The rect includes the current pull; measure from where the element rests.
        const r = el.getBoundingClientRect();
        // The browser writes '12px' when y is 0, so default each part.
        const [tx = 0, ty = 0] = el.style.translate.split(' ').map((v) => parseFloat(v) || 0);
        const cx = r.left - tx + r.width / 2;
        const cy = r.top - ty + r.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const outside = Math.hypot(Math.max(0, Math.abs(dx) - r.width / 2), Math.max(0, Math.abs(dy) - r.height / 2));
        if (outside > range) {
          if (pulled) el.style.translate = '';
          pulled = false;
          return;
        }
        const falloff = 1 - outside / range; // full pull inside, fading to nothing at the edge of the range
        el.style.translate = `${(dx * strength * falloff).toFixed(1)}px ${(dy * strength * falloff).toFixed(1)}px`;
        pulled = true;
      });
    };
    const reset = () => {
      cancelAnimationFrame(raf);
      el.style.translate = '';
      pulled = false;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', reset);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', reset);
      reset();
    };
  }, [ref, enabled, strength, range]);
}
