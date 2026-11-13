import { forwardRef } from 'react';
import { colorVars, splitGlassProps } from '../../context.js';
import { useLiquidGlass } from '../../hooks/useLiquidGlass';
import { softFill, toneColor } from '../../lib/tones.js';
import { cn } from '../../utils';

const SIZES = {
  sm: { box: 'h-5 gap-1 px-2 text-[11px]', dot: 'size-1.5', icon: 11 },
  md: { box: 'h-6 gap-1.5 px-2.5 text-[12px]', dot: 'size-1.5', icon: 13 },
  lg: { box: 'h-8 gap-2 px-3.5 text-[14px]', dot: 'size-2', icon: 15 },
};

const REMOVE_ICON = (
  <svg viewBox="0 0 24 24" width="0.9em" height="0.9em" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
    <path d="M7 7l10 10M17 7 7 17" />
  </svg>
);

/**
 * Small label for status, counts and tags. Tones: neutral, accent, positive,
 * negative, warning, info — or any CSS colour.
 *
 * @param {'neutral'|'accent'|'positive'|'negative'|'warning'|'info'|string} [tone='neutral']
 * @param {'soft'|'solid'|'outline'|'glass'} [appearance='soft'] glass = a small liquid-glass capsule (glass `variant` regular/clear still applies to it)
 * @param {'sm'|'md'|'lg'} [size='md']
 * @param {boolean} [dot] coloured dot before the text
 * @param {boolean} [pulse] dot pulses (live / recording)
 * @param {import('react').ReactNode} [icon]
 * @param {'pill'|'rounded'} [shape='pill']
 * @param {(event) => void} [onRemove] adds a remove button (filter chips, tags)
 * @param {string} [removeLabel='Remove']
 */
export const GlassBadge = forwardRef(function GlassBadge(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const {
    tone = 'neutral',
    appearance = 'soft',
    size = 'md',
    dot = false,
    pulse = false,
    icon,
    shape = 'pill',
    onRemove,
    removeLabel = 'Remove',
    as: Component = 'span',
    className,
    style,
    children,
    onPointerMove,
    onPointerLeave,
    ...dom
  } = rest;

  const S = SIZES[size] ?? SIZES.md;
  const color = toneColor(tone);
  const neutral = color === 'currentColor';
  const isGlass = appearance === 'glass';
  const g = useLiquidGlass({ thickness: 6, refraction: 35, blur: 4, shadow: 0.25, ...glass, onPointerMove, onPointerLeave }, null);

  // Coloured text is mixed with the surrounding text colour so it stays legible on any glass.
  const ink = neutral ? undefined : `color-mix(in srgb, ${color} 62%, currentColor)`;
  const looks = {
    soft: { color: ink, background: softFill(color, neutral ? 12 : 24) },
    solid: neutral ? { background: softFill('currentColor', 24) } : { color: 'var(--lg-on-accent)', background: color },
    outline: { color: ink, boxShadow: `inset 0 0 0 1px ${softFill(color, 60)}` },
    glass: { color: ink, ...g.style },
  };

  return (
    <Component
      ref={(el) => {
        if (isGlass) g.ref(el);
        if (typeof ref === 'function') ref(el);
        else if (ref) ref.current = el;
      }}
      className={cn(
        'inline-flex shrink-0 items-center leading-none font-semibold whitespace-nowrap tabular-nums',
        S.box,
        shape === 'pill' ? 'rounded-full' : 'rounded-md',
        isGlass && 'glass [--lg-radius:9999px]',
        onRemove && 'pr-1',
        className,
      )}
      style={{ ...colorVars(glass.colors), ...(looks[appearance] ?? looks.soft), ...style }}
      {...(isGlass ? g.dataProps : null)}
      {...dom}
    >
      {isGlass && g.filter}
      {dot && (
        <span className={cn('relative shrink-0 rounded-full', S.dot)} style={{ background: neutral ? 'currentColor' : color }}>
          {pulse && <span className="absolute inset-0 animate-ping rounded-full bg-inherit motion-reduce:hidden" />}
        </span>
      )}
      {icon && (
        <span className="grid shrink-0 place-items-center" style={{ fontSize: S.icon }}>
          {icon}
        </span>
      )}
      {children}
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label={removeLabel}
          className="ml-0.5 grid aspect-square h-[80%] cursor-pointer appearance-none place-items-center rounded-full border-0 bg-transparent p-0 text-inherit opacity-70 transition hover:bg-(--lg-row-hover) hover:opacity-100 focus-visible:outline-2 focus-visible:outline-(--lg-text)"
        >
          {REMOVE_ICON}
        </button>
      )}
    </Component>
  );
});
