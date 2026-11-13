import { pageWindow } from '../../lib/table.js';
import { cn } from '../../utils';

const btn =
  'grid h-8 min-w-8 cursor-pointer appearance-none place-items-center rounded-full border-0 bg-transparent px-2 font-[inherit] text-[13px] text-inherit tabular-nums transition-colors hover:bg-(--lg-row-hover) disabled:cursor-default disabled:opacity-35 disabled:hover:bg-transparent focus-visible:outline-2 focus-visible:outline-(--lg-text)';

const chevron = (d) => (
  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);
const PREV_ICON = chevron('m15 6-6 6 6 6');
const NEXT_ICON = chevron('m9 6 6 6-6 6');

/** Page range + page buttons under a GlassTable. Internal. */
export function TablePagination({ page, pageCount, pageSize, total, onPageChange, labels, showPageNumbers = true, className }) {
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);
  return (
    <nav aria-label={labels.pagination} className={cn('flex items-center gap-1', className)}>
      <span className="mr-2 text-[13px] text-(--lg-muted) tabular-nums">{labels.range(from, to, total)}</span>
      <button type="button" className={btn} onClick={() => onPageChange(page - 1)} disabled={page <= 1} aria-label={labels.previous}>
        {PREV_ICON}
      </button>
      {showPageNumbers &&
        pageWindow(page, pageCount).map((p, i) =>
          p === 'gap' ? (
            <span key={`gap${i}`} className="px-1 text-(--lg-muted)" aria-hidden="true">
              …
            </span>
          ) : (
            <button
              key={p}
              type="button"
              className={cn(btn, 'aria-[current=page]:bg-(--lg-active-fill) aria-[current=page]:font-semibold')}
              aria-current={p === page ? 'page' : undefined}
              aria-label={labels.page(p)}
              onClick={() => onPageChange(p)}
            >
              {p}
            </button>
          ),
        )}
      <button type="button" className={btn} onClick={() => onPageChange(page + 1)} disabled={page >= pageCount} aria-label={labels.next}>
        {NEXT_ICON}
      </button>
    </nav>
  );
}
