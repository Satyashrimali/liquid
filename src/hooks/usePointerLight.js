import { useCallback } from 'react';

/**
 * Makes the light follow the pointer:
 *  --lg-x / --lg-y  position of the specular highlight
 *  --lg-angle       direction of the rim light (bright edge faces the pointer)
 * Written straight to the style of `target` (the small light layer inside the
 * glass) — no React re-render per mouse move, and nothing else gets restyled.
 * Without `target` they go on the element itself.
 *
 * @param {{ enabled?: boolean, target?: import('react').RefObject<HTMLElement>, onPointerMove?: Function, onPointerLeave?: Function }} [options]
 */
export function usePointerLight({ enabled = true, target, onPointerMove, onPointerLeave } = {}) {
  const handleMove = useCallback(
    (e) => {
      onPointerMove?.(e);
      if (!enabled) return;
      const el = e.currentTarget;
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const angle = (Math.atan2(x - r.width / 2, -(y - r.height / 2)) * 180) / Math.PI;
      const s = (target?.current ?? el).style;
      s.setProperty('--lg-x', `${x}px`);
      s.setProperty('--lg-y', `${y}px`);
      s.setProperty('--lg-angle', `${angle + 180}deg`);
    },
    [enabled, target, onPointerMove],
  );

  const handleLeave = useCallback(
    (e) => {
      onPointerLeave?.(e);
      const s = (target?.current ?? e.currentTarget).style;
      s.removeProperty('--lg-x');
      s.removeProperty('--lg-y');
      s.removeProperty('--lg-angle');
    },
    [target, onPointerLeave],
  );

  return { onPointerMove: handleMove, onPointerLeave: handleLeave };
}
