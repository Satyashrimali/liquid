import { rowClass } from './rowClass';

/** Colour picker row. Empty string = "default" (nothing set). */
export function ColorControl({ label, value, onChange }) {
  return (
    <div className={rowClass}>
      <span className="shrink-0 text-zinc-400">{label}</span>
      <span className="flex items-center gap-2">
        {value ? (
          <button type="button" onClick={() => onChange('')} className="rounded-md px-1.5 py-0.5 text-[11px] text-zinc-500 hover:bg-white/10 hover:text-white">
            Reset
          </button>
        ) : (
          <span className="text-zinc-500">Default</span>
        )}
        <label className="relative size-6 cursor-pointer overflow-hidden rounded-md ring-1 ring-white/20" style={{ background: value || 'repeating-conic-gradient(#3f3f46 0 25%, #18181b 0 50%) 0 0 / 8px 8px' }}>
          <input type="color" value={value || '#0a84ff'} onChange={(e) => onChange(e.target.value)} aria-label={label} className="absolute inset-0 cursor-pointer opacity-0" />
        </label>
      </span>
    </div>
  );
}
