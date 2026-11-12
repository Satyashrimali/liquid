import { rowClass } from './rowClass';

/** options: ['a', 'b'] or [{ value, label }] */
export function SelectControl({ label, value, options, onChange }) {
  return (
    <label className={`${rowClass} cursor-pointer`}>
      <span className="text-zinc-400">{label}</span>
      <span className="relative flex items-center gap-1.5 text-zinc-100">
        {options.find((o) => (o.value ?? o) === value)?.label ?? value}
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="absolute inset-0 cursor-pointer opacity-0" aria-label={label}>
        {options.map((o) => (
          <option key={o.value ?? o} value={o.value ?? o}>
            {o.label ?? o}
          </option>
        ))}
      </select>
    </label>
  );
}
