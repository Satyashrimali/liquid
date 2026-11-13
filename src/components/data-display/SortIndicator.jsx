import { cn } from '../../utils';

/** Up/down chevrons for a sortable column header. Internal to GlassTable. */
export function SortIndicator({ direction, className }) {
  return (
    <svg viewBox="0 0 12 16" width="9" height="12" fill="currentColor" aria-hidden="true" className={cn('shrink-0', className)}>
      <path d="M6 1.5 10 6H2z" opacity={direction === 'asc' ? 1 : 0.3} />
      <path d="M6 14.5 2 10h8z" opacity={direction === 'desc' ? 1 : 0.3} />
    </svg>
  );
}
