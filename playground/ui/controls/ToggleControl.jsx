import { rowClass } from './rowClass';

export function ToggleControl({ label, value, onChange }) {
  return (
    <label className={`${rowClass} cursor-pointer`}>
      <span className="text-zinc-400">{label}</span>
      <input type="checkbox" checked={value} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" />
      <span
        aria-hidden="true"
        className="relative h-5 w-9 rounded-full bg-white/15 transition-colors peer-checked:bg-brand/80 after:absolute after:top-0.5 after:left-0.5 after:size-4 after:rounded-full after:bg-white after:shadow after:transition-transform peer-checked:after:translate-x-4"
      />
    </label>
  );
}
