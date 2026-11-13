import { forwardRef } from 'react';
import { softFill, toneColor } from '../../lib/tones.js';
import { cn } from '../../utils';
import { SurfaceOrDiv } from '../shared/SurfaceOrDiv';

/**
 * Vertical timeline for activity feeds, order tracking and changelogs.
 *
 * Item shape: { id?, title, time?, description?, icon?, tone?, pending?, content? }
 *  - icon: shows in a tinted circle instead of a dot
 *  - pending: hollow marker and dashed line (steps still to come)
 *  - content: any extra node under the description (avatars, buttons, a card)
 *
 * @param {object[]} items
 * @param {'top'|'side'} [timePosition='top'] time above the title, or in its own left column
 * @param {number|string} [timeWidth=88] side column width
 * @param {number} [markerSize=12] dot size in px (icon markers are 2.4× this)
 * @param {'solid'|'dashed'} [lineStyle='solid']
 * @param {'neutral'|'accent'|'positive'|'negative'|'warning'|'info'|string} [tone='accent'] default marker colour
 * @param {boolean} [surface=false]
 * @param {{ item?, marker?, line?, time?, title?, description?, content? }} [classNames]
 */
export const GlassTimeline = forwardRef(function GlassTimeline(
  {
    items = [],
    timePosition = 'top',
    timeWidth = 88,
    markerSize = 12,
    lineStyle = 'solid',
    tone = 'accent',
    surface = false,
    classNames = {},
    className,
    style,
    ...rest
  },
  ref,
) {
  const hasIcons = items.some((it) => it.icon);
  const rail = hasIcons ? Math.round(markerSize * 2.4) : markerSize;

  return (
    <SurfaceOrDiv ref={ref} surface={surface} as="ol" className={cn('m-0 list-none p-0', surface && 'p-5', className)} style={style} {...rest}>
      {items.map((item, i) => {
        const color = toneColor(item.tone ?? tone, 'accent');
        const last = i === items.length - 1;
        const nextPending = items[i + 1]?.pending;
        const markerBox = item.icon ? rail : markerSize;
        return (
          <li key={item.id ?? i} className={cn('relative flex gap-3.5', classNames.item, item.className)} style={item.style}>
            {timePosition === 'side' && (
              <div className={cn('shrink-0 pt-0.5 text-right text-[12.5px] text-(--lg-muted) tabular-nums', classNames.time)} style={{ width: timeWidth }}>
                {item.time}
              </div>
            )}
            <div className="relative flex shrink-0 flex-col items-center" style={{ width: rail }}>
              <span
                className={cn('relative z-[1] grid shrink-0 place-items-center rounded-full', classNames.marker)}
                style={{
                  width: markerBox,
                  height: markerBox,
                  marginTop: item.icon ? 0 : Math.max(0, (20 - markerSize) / 2),
                  background: item.pending ? 'transparent' : color,
                  boxShadow: item.pending ? `inset 0 0 0 2px ${softFill('currentColor', 35)}` : `0 0 0 4px ${softFill(color, 22)}`,
                  color: item.pending ? 'var(--lg-muted)' : 'var(--lg-on-accent)',
                  fontSize: Math.round(rail * 0.5),
                }}
              >
                {item.icon}
              </span>
              {!last && (
                <span
                  aria-hidden="true"
                  className={cn('mt-1.5 mb-1 w-0 flex-1 border-l-2', classNames.line)}
                  style={{ borderStyle: lineStyle === 'dashed' || nextPending ? 'dashed' : 'solid', borderColor: 'var(--lg-divider)', minHeight: 16 }}
                />
              )}
            </div>
            <div className={cn('min-w-0 flex-1', last ? 'pb-0' : 'pb-6')} style={{ paddingTop: item.icon ? Math.max(0, (rail - 20) / 2) : 0 }}>
              {timePosition === 'top' && item.time && <div className={cn('text-[12.5px] text-(--lg-muted) tabular-nums', classNames.time)}>{item.time}</div>}
              <div className={cn('text-[15px] leading-5 font-semibold', item.pending && 'text-(--lg-muted)', classNames.title)}>{item.title}</div>
              {item.description && <div className={cn('mt-0.5 text-[13.5px] leading-snug text-(--lg-muted)', classNames.description)}>{item.description}</div>}
              {item.content && <div className={cn('mt-2.5', classNames.content)}>{item.content}</div>}
            </div>
          </li>
        );
      })}
    </SurfaceOrDiv>
  );
});
