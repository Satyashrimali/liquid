import { cn } from '../../utils';

/** Search field in the GlassTable toolbar. Internal. */
export function TableSearch({ value, onChange, placeholder, clearLabel, className }) {
  return (
    <label className={cn('relative flex h-9 w-60 max-w-full min-w-0 items-center', className)}>
      <svg
        viewBox="0 0 24 24"
        width="15"
        height="15"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        aria-hidden="true"
        className="pointer-events-none absolute left-3 text-(--lg-muted)"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <input
        type="search"
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className={cn(
          'lg-input size-full min-w-0 appearance-none rounded-full border-0 bg-(--lg-field) pr-8 pl-9 font-[inherit] text-[14px] text-inherit',
          'placeholder:text-(--lg-muted) [&::-webkit-search-cancel-button]:hidden',
          'outline-none focus-visible:shadow-[inset_0_0_0_1.5px_var(--lg-accent)]',
        )}
      />
      {value ? (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label={clearLabel}
          className="absolute right-1.5 grid size-6 cursor-pointer appearance-none place-items-center rounded-full border-0 bg-transparent p-0 text-(--lg-muted) hover:text-inherit"
        >
          <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      ) : null}
    </label>
  );
}
