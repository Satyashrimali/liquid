/* Helpers for the scroll-driven components (Reveal, Parallax, Scroll Showcase…). */

export const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));

/** Map v from [a, b] to [0, 1], clamped. */
export const remap = (v, a, b) => (b === a ? (v >= b ? 1 : 0) : clamp((v - a) / (b - a)));

/** Linear interpolation. */
export const mix = (a, b, t) => a + (b - a) * t;

/**
 * A `scrollContainer` prop can be a ref, an element, or nothing (the window).
 * Returns the element, or null for the window.
 */
export function resolveContainer(container) {
  if (!container) return null;
  if (typeof window !== 'undefined' && container === window) return null;
  return 'current' in container ? container.current : container;
}

/** Top and height of the visible scroll area, in viewport coordinates. */
export function viewportBox(el) {
  if (!el) return { top: 0, height: window.innerHeight, width: window.innerWidth };
  const r = el.getBoundingClientRect();
  return { top: r.top, height: el.clientHeight, width: el.clientWidth };
}

/**
 * Where an element is in its scroll area.
 *   top     – element top relative to the top of the visible area, px
 *   height  – element height
 *   vh      – height of the visible area
 *   cover   – 0 as its top enters at the bottom, 1 as its bottom leaves at the top
 *   contain – 0 as its top reaches the top, 1 as its bottom reaches the bottom (for tall, pinned sections)
 */
export function measureScroll(el, container) {
  const box = viewportBox(container);
  const r = el.getBoundingClientRect();
  const top = r.top - box.top;
  const vh = box.height;
  return {
    top,
    height: r.height,
    vh,
    vw: box.width,
    cover: remap(vh - top, 0, vh + r.height),
    contain: r.height > vh ? remap(-top, 0, r.height - vh) : remap(vh - top, 0, vh + r.height),
  };
}

/** Smoothly scroll the window or a container so `el` sits at `align` (0 top … 0.5 centre … 1 bottom). */
export function scrollToElement(el, container, align = 0.5, behavior = 'smooth') {
  const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const box = viewportBox(container);
  const r = el.getBoundingClientRect();
  const delta = r.top - box.top - (box.height - Math.min(r.height, box.height)) * align;
  const target = container ?? window;
  const current = container ? container.scrollTop : window.scrollY;
  target.scrollTo({ top: current + delta, behavior: reduce ? 'auto' : behavior });
}

/** Scroll the window or a container to an absolute position. */
export function scrollToTop(container, top = 0) {
  const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  (container ?? window).scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
}
