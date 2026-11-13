import { useRef } from 'react';
import { useControllable } from './useControllable.js';

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

/**
 * Drag-to-resize logic for a split pane. Returns the current size and the
 * props for the handle (a `role="separator"` element): pointer drag with
 * capture, ← / → (Shift = bigger steps), Home / End, double-click to reset.
 *
 * @param {object} o
 * @param {number} [o.size] / [o.defaultSize=420] / [o.onSizeChange] px, controlled or not
 * @param {number} [o.min=280] / [o.max=900]
 * @param {'left'|'right'} [o.side='right'] which side of the handle the resized pane is on
 * @param {number} [o.step=16] keyboard step in px
 * @returns {{ size: number, handleProps: object, dragging: boolean }}
 */
export function useResizable({ size, defaultSize = 420, onSizeChange, min = 280, max = 900, side = 'right', step = 16 } = {}) {
  const [value, setValue] = useControllable(size, defaultSize, onSizeChange);
  const drag = useRef(null);
  const dir = side === 'right' ? -1 : 1; // moving the pointer right shrinks a right-hand pane

  const set = (v) => setValue(clamp(Math.round(v), min, max));

  const handleProps = {
    role: 'separator',
    tabIndex: 0,
    'aria-orientation': 'vertical',
    'aria-valuenow': value,
    'aria-valuemin': min,
    'aria-valuemax': max,
    onPointerDown: (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      drag.current = { x: e.clientX, start: value };
      e.currentTarget.setPointerCapture(e.pointerId);
      e.currentTarget.dataset.dragging = '';
    },
    onPointerMove: (e) => {
      const d = drag.current;
      if (d) set(d.start + dir * (e.clientX - d.x));
    },
    onPointerUp: (e) => {
      drag.current = null;
      delete e.currentTarget.dataset.dragging;
    },
    onPointerCancel: (e) => {
      drag.current = null;
      delete e.currentTarget.dataset.dragging;
    },
    onDoubleClick: () => set(defaultSize),
    onKeyDown: (e) => {
      const s = e.shiftKey ? step * 4 : step;
      const next = { ArrowLeft: value - dir * s, ArrowRight: value + dir * s, Home: min, End: max }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      set(next);
    },
  };

  return { size: value, handleProps, dragging: drag.current != null };
}
