import { useRef } from 'react';
import { rowClass } from './rowClass';

function format(v, step) {
  const decimals = step < 1 ? Math.min(2, String(step).split('.')[1]?.length ?? 2) : 0;
  return Number(v).toFixed(decimals);
}

const SLOP = 6; // px a touch must move before we decide between "scroll" and "slide"

/**
 * Slider row — the fill behind the label shows the amount. Press or drag
 * anywhere on the row to set it. On touch screens a sideways drag sets the
 * value and an up/down swipe still scrolls the page. The native range input
 * underneath keeps keyboard and screen-reader support.
 */
export function RangeControl({ label, value, min, max, step = 1, unit = '', onChange }) {
  const pct = ((value - min) / (max - min)) * 100;
  const gesture = useRef(null);

  const valueAt = (el, clientX) => {
    const r = el.getBoundingClientRect();
    const raw = min + Math.min(1, Math.max(0, (clientX - r.left) / r.width)) * (max - min);
    const snapped = Math.round((raw - min) / step) * step + min;
    return Number(Math.min(max, Math.max(min, snapped)).toFixed(6));
  };

  const onPointerDown = (e) => {
    if (e.button !== 0) return;
    const el = e.currentTarget;
    if (e.pointerType === 'touch') {
      gesture.current = { id: e.pointerId, x: e.clientX, y: e.clientY, sliding: false };
      return;
    }
    e.preventDefault();
    gesture.current = { id: e.pointerId, sliding: true };
    el.setPointerCapture(e.pointerId);
    onChange(valueAt(el, e.clientX));
  };
  const onPointerMove = (e) => {
    const g = gesture.current;
    if (!g || g.id !== e.pointerId) return;
    if (!g.sliding) {
      const dx = Math.abs(e.clientX - g.x);
      const dy = Math.abs(e.clientY - g.y);
      if (dy > SLOP && dy > dx) {
        gesture.current = null; // a scroll: leave it to the browser
        return;
      }
      if (dx < SLOP) return;
      g.sliding = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    onChange(valueAt(e.currentTarget, e.clientX));
  };
  const end = () => {
    gesture.current = null;
  };

  return (
    <label
      className={`${rowClass} cursor-ew-resize touch-pan-y select-none`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={end}
      onPointerCancel={end}
    >
      <span className="pointer-events-none absolute inset-y-0 left-0 bg-white/[0.07]" style={{ width: `${pct}%` }} />
      <span className="pointer-events-none absolute inset-y-2.5 w-[2px] rounded bg-white/50" style={{ left: `calc(${pct}% - 1px)` }} />
      <span className="relative text-zinc-400">{label}</span>
      <span className="relative font-mono text-[12px] tabular-nums text-zinc-100">
        {format(value, step)}
        {unit}
      </span>
      {/* Keyboard and screen readers use the native slider; pointers are handled by the row above. */}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="pointer-events-none absolute inset-0 opacity-0"
        aria-label={label}
      />
    </label>
  );
}
