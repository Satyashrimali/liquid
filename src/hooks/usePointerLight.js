import { useCallback } from 'react';

/**
 * Makes the light follow the pointer:
 *  --lg-x / --lg-y  position of the specular highlight
 *  --lg-angle       direction of the rim light (bright edge faces the pointer)
 * Written straight to the element's style — no React re-render per mouse move.
 */
export function usePointerLight({ enabled = true, onPointerMove, onPointerLeave } = {}) {
  const handleMove = useCallback(
    (e) => {
      onPointerMove?.(e);
      if (!enabled) return;
      const el = e.currentTarget;
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const angle = (Math.atan2(x - r.width / 2, -(y - r.height / 2)) * 180) / Math.PI;
      el.style.setProperty('--lg-x', `${x}px`);
      el.style.setProperty('--lg-y', `${y}px`);
      el.style.setProperty('--lg-angle', `${angle + 180}deg`);
    },
    [enabled, onPointerMove],
  );

  const handleLeave = useCallback(
    (e) => {
      onPointerLeave?.(e);
      const s = e.currentTarget.style;
      s.removeProperty('--lg-x');
      s.removeProperty('--lg-y');
      s.removeProperty('--lg-angle');
    },
    [onPointerLeave],
  );

  return { onPointerMove: handleMove, onPointerLeave: handleLeave };
}
