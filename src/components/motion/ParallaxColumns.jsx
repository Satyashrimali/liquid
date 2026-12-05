import { forwardRef, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { useScrollProgress } from '../../hooks/useScrollProgress.js';
import { cn } from '../../utils';

const RATIOS = ['3 / 4', '4 / 5', '1 / 1', '4 / 3', '3 / 4', '2 / 3'];

/**
 * A wall of photos in columns that slide past each other as you scroll — odd
 * columns up, even columns down — for a lively gallery or a hero backdrop.
 * The box clips them; scroll-linked, no re-renders. Still with Reduce Motion.
 *
 * @param {any[]} items image URLs, or anything with renderItem
 * @param {(item, index) => ReactNode} [renderItem]
 * @param {number} [columns=3]
 * @param {number} [distance=260] px each column travels while the wall crosses the view
 * @param {number} [height=640] px height of the wall
 * @param {number} [gap=14] px
 * @param {number} [itemRadius=18] px
 * @param {boolean} [fade=true] fade the top and bottom edges
 * @param {Ref | Element} [scrollContainer]
 * @param {{ column?, item? }} [classNames]
 */
export const ParallaxColumns = forwardRef(function ParallaxColumns(
  { items = [], renderItem, columns = 3, distance = 260, height = 640, gap = 14, itemRadius = 18, fade = true, scrollContainer, className, classNames = {}, style, ...dom },
  ref,
) {
  const root = useRef(null);
  const cols = useRef([]);
  const reduce = useReducedMotion();
  const n = Math.max(1, Math.round(columns));

  useScrollProgress(
    root,
    ({ cover }) => {
      const c = cover - 0.5;
      cols.current.forEach((col, i) => {
        if (!col) return;
        const dir = i % 2 ? 1 : -1;
        col.style.transform = `translate3d(0, ${(dir * c * distance * (1 + (i % 3) * 0.2) - distance * 0.3).toFixed(1)}px, 0)`;
      });
    },
    { scrollContainer, enabled: !reduce },
  );

  // Deal items round-robin into columns, repeating so every column is taller than the box.
  const perColumn = Math.max(4, Math.ceil(items.length / n) + 2);
  const columnsItems = Array.from({ length: n }, (_, c) => Array.from({ length: perColumn }, (_, k) => (items.length ? (c + k * n) % items.length : 0)));
  const mask = fade ? 'linear-gradient(to bottom, transparent, #000 12%, #000 88%, transparent)' : undefined;

  return (
    <div
      ref={(node) => {
        root.current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) ref.current = node;
      }}
      className={cn('relative overflow-hidden', className)}
      style={{ height, maskImage: mask, WebkitMaskImage: mask, ...style }}
      {...dom}
    >
      <div className="grid h-full items-start" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))`, gap }}>
        {columnsItems.map((list, c) => (
          <div key={c} ref={(el) => (cols.current[c] = el)} className={cn('flex flex-col will-change-transform', classNames.column)} style={{ gap, marginTop: c % 2 ? -height * 0.25 : 0 }}>
            {list.map((idx, k) => {
              const item = items[idx];
              return (
                <div key={k} className={cn('overflow-hidden', classNames.item)} style={{ borderRadius: itemRadius, aspectRatio: RATIOS[(c + k) % RATIOS.length] }} aria-hidden={k >= Math.ceil(items.length / n) || undefined}>
                  {renderItem ? (
                    renderItem(item, idx)
                  ) : (
                    <img src={typeof item === 'string' ? item : item?.src} alt={k < Math.ceil(items.length / n) ? (item?.alt ?? '') : ''} draggable={false} className="size-full object-cover" />
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
});
