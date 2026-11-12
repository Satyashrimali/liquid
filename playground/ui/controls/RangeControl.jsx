import { rowClass } from './rowClass';

function format(v, step) {
  const decimals = step < 1 ? Math.min(2, String(step).split('.')[1]?.length ?? 2) : 0;
  return Number(v).toFixed(decimals);
}

/** Slider row — the fill behind the label shows the amount. */
export function RangeControl({ label, value, min, max, step = 1, unit = '', onChange }) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <label className={`${rowClass} cursor-ew-resize`}>
      <span className="pointer-events-none absolute inset-y-0 left-0 bg-white/[0.07]" style={{ width: `${pct}%` }} />
      <span className="pointer-events-none absolute inset-y-2.5 w-[2px] rounded bg-white/50" style={{ left: `calc(${pct}% - 1px)` }} />
      <span className="relative text-zinc-400">{label}</span>
      <span className="relative font-mono text-[12px] tabular-nums text-zinc-100">
        {format(value, step)}
        {unit}
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="absolute inset-0 cursor-ew-resize opacity-0"
        aria-label={label}
      />
    </label>
  );
}
