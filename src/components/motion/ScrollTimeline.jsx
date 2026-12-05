import { forwardRef, useRef } from 'react';
import { useScrollProgress } from '../../hooks/useScrollProgress.js';
import { clamp } from '../../lib/scroll.js';
import { cn } from '../../utils';

/**
 * A timeline with a beam of light that fills down the line as you read; each
 * dot lights up and its entry slides in when the beam reaches it. For
 * changelogs, roadmaps, company history, order tracking.
 *
 * @param {{ id?, date?, title, content? }[]} items
 * @param {(item, index) => ReactNode} [renderItem] replace the default entry
 * @param {'left'|'alternate'} [layout='left'] line on the left, or down the middle with entries on both sides
 * @param {string[]} [palette] colours of the beam, top to bottom
 * @param {number} [readLine=0.55] where the beam's tip sits, share of the view from the top
 * @param {Ref | Element} [scrollContainer]
 * @param {{ line?, beam?, item?, dot?, date?, title?, content? }} [classNames]
 */
export const ScrollTimeline = forwardRef(function ScrollTimeline(
  { items = [], renderItem, layout = 'left', palette = ['#5ac8fa', '#bf5af2', '#ff375f'], readLine = 0.55, scrollContainer, className, classNames = {}, style, ...dom },
  ref,
) {
  const root = useRef(null);
  const beam = useRef(null);
  const rows = useRef([]);

  useScrollProgress(
    root,
    ({ top, height, vh }) => {
      const tip = vh * readLine - top; // px of the line that is above the reading line
      if (beam.current) beam.current.style.transform = `scaleY(${clamp(tip / Math.max(1, height)).toFixed(4)})`;
      rows.current.forEach((row) => {
        if (!row) return;
        const on = row.offsetTop + 12 <= tip;
        if (on !== (row.dataset.on === 'true')) row.dataset.on = on ? 'true' : 'false';
      });
    },
    { scrollContainer },
  );

  const alt = layout === 'alternate';
  const gradient = `linear-gradient(to bottom, ${palette.join(', ')})`;

  return (
    <div
      ref={(node) => {
        root.current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) ref.current = node;
      }}
      className={cn('relative', className)}
      style={style}
      {...dom}
    >
      <div aria-hidden="true" className={cn('absolute top-0 bottom-0 w-[2px] -translate-x-1/2 rounded-full bg-(--lg-track)', alt ? 'left-1/2' : 'left-[11px]', classNames.line)}>
        <div ref={beam} className={cn('h-full w-full origin-top rounded-full', classNames.beam)} style={{ background: gradient, transform: 'scaleY(0)', boxShadow: `0 0 12px ${palette[0]}` }} />
      </div>
      <ol className="m-0 flex list-none flex-col gap-14 p-0">
        {items.map((item, i) => {
          const right = alt && i % 2 === 1;
          return (
            <li
              key={item.id ?? i}
              ref={(el) => (rows.current[i] = el)}
              data-on="false"
              className={cn('group relative', alt ? 'grid grid-cols-2 gap-12' : 'pl-10', classNames.item)}
            >
              <span
                aria-hidden="true"
                className={cn(
                  'absolute top-1.5 size-[14px] -translate-x-1/2 rounded-full border-2 border-(--lg-track) bg-[#0b0b0f] transition-all duration-500',
                  'group-data-[on=true]:scale-110 group-data-[on=true]:border-transparent',
                  alt ? 'left-1/2' : 'left-[11px]',
                  classNames.dot,
                )}
                style={{ '--lg-dot': palette[Math.min(palette.length - 1, Math.floor((i / Math.max(1, items.length - 1)) * (palette.length - 1)))] }}
              >
                <span className="absolute inset-[-2px] rounded-full opacity-0 transition-opacity duration-500 group-data-[on=true]:opacity-100" style={{ background: 'var(--lg-dot)', boxShadow: '0 0 14px var(--lg-dot)' }} />
              </span>
              <div
                className={cn(
                  'translate-y-4 opacity-35 transition-all duration-700 ease-out group-data-[on=true]:translate-y-0 group-data-[on=true]:opacity-100',
                  alt && (right ? 'col-start-2' : 'col-start-1 text-right'),
                )}
              >
                {renderItem ? (
                  renderItem(item, i)
                ) : (
                  <>
                    {item.date && <div className={cn('text-[12.5px] font-semibold tracking-wide text-(--lg-muted) uppercase', classNames.date)}>{item.date}</div>}
                    <div className={cn('mt-1 text-[20px] font-semibold tracking-tight', classNames.title)}>{item.title}</div>
                    {item.content && <div className={cn('mt-2 text-[15px] leading-relaxed text-(--lg-muted)', classNames.content)}>{item.content}</div>}
                  </>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
});
