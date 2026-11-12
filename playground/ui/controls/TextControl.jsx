import { rowClass } from './rowClass';

export function TextControl({ label, value, onChange }) {
  return (
    <label className={rowClass}>
      <span className="shrink-0 text-zinc-400">{label}</span>
      <input value={value} onChange={(e) => onChange(e.target.value)} className="w-full min-w-0 bg-transparent text-right text-zinc-100 outline-none" />
    </label>
  );
}
