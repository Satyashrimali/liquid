import { forwardRef } from 'react';
import { colorVars, splitGlassProps } from '../../context.js';
import { cn } from '../../utils';
import { AVATAR_SIZES, GlassAvatar } from './GlassAvatar';

/**
 * Overlapping stack of avatars with a "+N" for the rest. Hover spreads them
 * out (optional).
 *
 * @param {{ src?, name?, alt?, status?, color?, icon?, key? }[]} items
 * @param {number} [max=4] avatars shown before "+N"
 * @param {'xs'|'sm'|'md'|'lg'|'xl'|number} [size='md']
 * @param {number} [overlap=0.28] share of each avatar hidden behind the next (0–0.7)
 * @param {boolean} [spreadOnHover=false]
 * @param {boolean|string} [ring=true] ring that separates the avatars; a string sets its colour
 * @param {'circle'|'rounded'|'square'} [shape='circle']
 * @param {'gradient'|'soft'|'glass'} [appearance='gradient']
 * @param {(hidden: number, hiddenItems) => ReactNode} [renderMore] custom "+N"
 * @param {(item, index, event) => void} [onItemClick]
 * @param {(hiddenItems, event) => void} [onMoreClick]
 */
export const GlassAvatarGroup = forwardRef(function GlassAvatarGroup(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const {
    items = [],
    max = 4,
    size = 'md',
    overlap = 0.28,
    spreadOnHover = false,
    ring = true,
    shape = 'circle',
    appearance = 'gradient',
    renderMore,
    onItemClick,
    onMoreClick,
    moreLabel = (n) => `${n} more`,
    className,
    style,
    ...dom
  } = rest;

  const px = typeof size === 'number' ? size : (AVATAR_SIZES[size] ?? AVATAR_SIZES.md);
  const visible = items.slice(0, Math.max(0, max));
  const hidden = items.slice(visible.length);
  const pull = -Math.round(px * Math.min(0.7, Math.max(0, overlap)));
  const clickable = Boolean(onItemClick);

  const itemClass = cn(
    'relative ml-(--lg-pull) transition-[margin,translate] duration-500 ease-(--lg-spring) first:ml-0 hover:z-10 hover:-translate-y-0.5 motion-reduce:transition-none',
    spreadOnHover && 'group-hover/avatars:ml-1',
  );

  return (
    <div ref={ref} role="group" className={cn('group/avatars inline-flex items-center', className)} style={{ ...colorVars(glass.colors), ...style }} {...dom}>
      {visible.map((item, i) => {
        const { key: itemKey, ...itemProps } = item;
        const avatar = <GlassAvatar {...glass} {...itemProps} size={px} shape={item.shape ?? shape} appearance={item.appearance ?? appearance} ring={ring} />;
        return clickable ? (
          <button
            key={itemKey ?? item.name ?? i}
            type="button"
            onClick={(e) => onItemClick(item, i, e)}
            aria-label={item.name ?? item.alt}
            className={cn(itemClass, 'cursor-pointer appearance-none rounded-full border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-(--lg-text)')}
            style={{ '--lg-pull': `${pull}px`, zIndex: visible.length - i }}
          >
            {avatar}
          </button>
        ) : (
          <span key={itemKey ?? item.name ?? i} className={itemClass} style={{ '--lg-pull': `${pull}px`, zIndex: visible.length - i }}>
            {avatar}
          </span>
        );
      })}
      {hidden.length > 0 && (
        <span className={itemClass} style={{ '--lg-pull': `${pull}px` }}>
          {renderMore ? (
            renderMore(hidden.length, hidden)
          ) : (
            <GlassAvatar
              {...glass}
              size={px}
              shape={shape}
              appearance={appearance === 'glass' ? 'glass' : 'soft'}
              ring={ring}
              as={onMoreClick ? 'button' : 'span'}
              onClick={onMoreClick ? (e) => onMoreClick(hidden, e) : undefined}
              aria-label={moreLabel(hidden.length)}
              className={onMoreClick ? 'cursor-pointer appearance-none border-0 bg-transparent p-0 text-inherit' : undefined}
            >
              <span style={{ fontSize: Math.max(10, Math.round(px * 0.32)) }}>+{hidden.length}</span>
            </GlassAvatar>
          )}
        </span>
      )}
    </div>
  );
});
