import { BACKGROUNDS } from '../data/backgrounds';

/** Row of thumbnails for choosing the preview background. */
export function BackgroundPicker({ value, onChange }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5" role="radiogroup" aria-label="Preview background">
      {BACKGROUNDS.map((b) => (
        <button
          key={b.id}
          type="button"
          role="radio"
          aria-checked={value === b.id}
          title={b.label}
          onClick={() => onChange(b.id)}
          className="relative size-7 overflow-hidden rounded-lg ring-1 ring-white/15 transition hover:ring-white/40 aria-checked:ring-2 aria-checked:ring-brand"
        >
          {b.swatch ? (
            <span className="block size-full" style={{ background: b.swatch }} />
          ) : b.color ? (
            <span className="block size-full" style={{ background: b.color }} />
          ) : b.src ? (
            <img src={b.src} alt={b.label} className="size-full object-cover" />
          ) : (
            <span className="block size-full bg-[repeating-linear-gradient(115deg,#ff2d55_0_4px,#000_4px_9px,#0a84ff_9px_13px,#000_13px_18px)]" />
          )}
        </button>
      ))}
    </div>
  );
}
