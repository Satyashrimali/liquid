import { cloneElement, isValidElement } from 'react';

/**
 * Add props to the element a user passes as a trigger (`trigger={<GlassButton>Open</GlassButton>}`).
 * Event handlers run after the element's own, and are skipped if it calls
 * event.preventDefault(). Undefined values are left out. The element must
 * pass DOM props through to a real element: any native element, GlassButton…
 */
export function withTrigger(child, props) {
  if (!isValidElement(child)) return child;
  const merged = {};
  for (const [key, value] of Object.entries(props)) {
    if (value === undefined) continue;
    const own = child.props[key];
    merged[key] =
      typeof value === 'function' && typeof own === 'function'
        ? (e) => {
            own(e);
            if (!e?.defaultPrevented) value(e);
          }
        : value;
  }
  return cloneElement(child, merged);
}

/** Selector for the first thing to focus inside a panel. */
export const FOCUSABLE = 'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
