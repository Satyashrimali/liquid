import { useState } from 'react';
import { GlassArrowButton } from '../../src';
import { pickGlass } from '../data/glass';

const PAGES = 5;

export function ArrowButtonDemo({ p }) {
  const [page, setPage] = useState(0);
  const vertical = p.axis === 'vertical';
  return (
    <div className={`flex items-center gap-4 text-white ${vertical ? 'flex-col' : ''}`}>
      <GlassArrowButton
        {...pickGlass(p)}
        direction={vertical ? 'up' : 'left'}
        size={p.size}
        strokeWidth={p.strokeWidth}
        disabled={p.disableAtEnds && page === 0}
        onClick={() => setPage((n) => Math.max(0, n - 1))}
      />
      <span className="min-w-14 rounded-full bg-black/45 px-3 py-1 text-center text-[13px] font-medium tabular-nums backdrop-blur">
        {page + 1} / {PAGES}
      </span>
      <GlassArrowButton
        {...pickGlass(p)}
        direction={vertical ? 'down' : 'right'}
        size={p.size}
        strokeWidth={p.strokeWidth}
        disabled={p.disableAtEnds && page === PAGES - 1}
        onClick={() => setPage((n) => Math.min(PAGES - 1, n + 1))}
      />
    </div>
  );
}
