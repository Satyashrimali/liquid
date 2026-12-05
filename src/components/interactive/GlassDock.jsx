import { forwardRef, useCallback, useEffect, useRef, useState } from 'react';
import { splitGlassProps } from '../../context.js';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { cn } from '../../utils';
import { GlassSurface } from '../surfaces/GlassSurface';

/** Magnification falloff: 1 under the pointer, 0 at `distance` and beyond. */
const falloff = (d, distance) => (d >= distance ? 0 : (Math.cos((Math.PI * d) / distance) + 1) / 2);

/**
 * A macOS-style dock on liquid glass. Icons swell as the pointer passes over
 * them and their neighbours make room, a label floats above the one you're
 * on, and a dot marks the open ones.
 *
 * Icons grow with transforms only, so the glass bar is not re-measured every
 * frame; the bar widens once, smoothly, when the pointer arrives.
 *
 * @param {{ id?, label, icon, href?, onClick?, active?, background? }[]} items background: CSS for the icon tile (an app-icon gradient)
 * @param {number} [size=50] px icon size at rest (smaller when the dock would not fit its container)
 * @param {number} [magnification=1.75] scale of the icon under the pointer
 * @param {number} [distance=150] px over which neighbours grow too
 * @param {number} [gap=10] px between icons
 * @param {boolean} [showLabels=true] label above the hovered or focused icon
 * @param {(item, index, event) => void} [onSelect]
 * @param {import('react').ElementType} [linkAs='a'] for items with href
 * @param {{ item?, tile?, label?, dot? }} [classNames]
 */
export const GlassDock = forwardRef(function GlassDock(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const {
    items = [],
    size: sizeProp = 50,
    magnification = 1.75,
    distance = 150,
    gap = 10,
    showLabels = true,
    onSelect,
    linkAs: Link = 'a',
    className,
    classNames = {},
    style,
    'aria-label': ariaLabel = 'Dock',
    ...dom
  } = rest;
  const els = useRef([]);
  const bar = useRef(null);
  const [hover, setHover] = useState(false);
  const [room, setRoom] = useState(null);
  const setBar = useCallback(
    (node) => {
      bar.current = node;
      if (typeof ref === 'function') ref(node);
      else if (ref) ref.current = node;
    },
    [ref],
  );

  // Shrink the icons when the dock is wider than the space it sits in (phones).
  useEffect(() => {
    const parent = bar.current?.parentElement;
    if (!parent || typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(([entry]) => setRoom(entry.contentRect.width));
    ro.observe(parent);
    return () => ro.disconnect();
  }, []);
  const size = room ? Math.max(28, Math.min(sizeProp, Math.floor((room - 20 - gap * (items.length - 1)) / Math.max(1, items.length)))) : sizeProp;
  const reduce = useReducedMotion();
  const mag = reduce ? 1 : magnification;

  // How much wider the row gets with the pointer over its middle: the bar grows by this.
  let spread = 0;
  for (let k = -items.length; k <= items.length; k++) spread += size * (mag - 1) * falloff(Math.abs(k) * (size + gap), distance);
  const pad = 10;

  const move = (e) => {
    if (e.pointerType === 'touch') return;
    setHover(true);
    const box = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - box.left;
    const centres = els.current.map((el) => (el ? el.offsetLeft + size / 2 : 0));
    const scales = centres.map((c) => 1 + (mag - 1) * falloff(Math.abs(x - c), distance));
    const extras = scales.map((s) => size * (s - 1));
    // Width added to the left of the pointer: the pointer's icon stays under the pointer.
    const anchor = extras.reduce((sum, ex, j) => sum + ex * Math.min(1, Math.max(0, (x - (centres[j] - size / 2)) / size)), 0);
    let before = 0;
    els.current.forEach((el, i) => {
      if (!el) return;
      const shift = before + extras[i] / 2 - anchor;
      before += extras[i];
      el.style.transform = `translate3d(${shift.toFixed(2)}px, 0, 0) scale(${scales[i].toFixed(4)})`;
      el.style.setProperty('--lg-dock-s', scales[i].toFixed(4));
    });
  };
  const leave = () => {
    setHover(false);
    els.current.forEach((el) => {
      if (!el) return;
      el.style.transform = '';
      el.style.setProperty('--lg-dock-s', '1');
    });
  };

  return (
    <GlassSurface
      {...glass}
      ref={setBar}
      as="nav"
      aria-label={ariaLabel}
      radius={glass.radius ?? Math.round(size * 0.42 + pad)}
      className={cn('relative inline-flex items-end', className)}
      style={{ gap, padding: pad, paddingInline: pad + (hover ? spread / 2 : 0), transition: 'padding 260ms cubic-bezier(0.22, 1, 0.36, 1)', ...style }}
      onPointerMove={move}
      onPointerLeave={leave}
      {...dom}
    >
      {items.map((item, i) => {
        const Tag = item.href ? Link : 'button';
        const linkProps = item.href ? (Link === 'a' ? { href: item.href } : { to: item.href }) : { type: 'button' };
        return (
          <Tag
            key={item.id ?? i}
            ref={(el) => (els.current[i] = el)}
            {...linkProps}
            aria-label={item.label}
            aria-current={item.active ? 'true' : undefined}
            onClick={(e) => {
              item.onClick?.(e);
              onSelect?.(item, i, e);
            }}
            className={cn(
              'group relative grid shrink-0 cursor-pointer appearance-none place-items-center border-0 bg-transparent p-0 text-inherit no-underline outline-none',
              'origin-bottom transition-transform duration-150 ease-out',
              classNames.item,
            )}
            style={{ width: size, height: size, '--lg-dock-s': 1 }}
          >
            <span
              className={cn(
                'grid size-full place-items-center overflow-hidden rounded-[28%] bg-(--lg-field) text-[length:calc(var(--lg-dock-size)*0.5)] shadow-[0_6px_16px_rgb(0_0_0/0.25)] ring-1 ring-white/10',
                'group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-current',
                classNames.tile,
              )}
              style={{ background: item.background, '--lg-dock-size': `${size}px` }}
            >
              {item.icon}
            </span>
            {showLabels && (
              <span
                aria-hidden="true"
                className={cn(
                  'pointer-events-none absolute bottom-full left-1/2 mb-2.5 -translate-x-1/2 rounded-lg bg-black/70 px-2.5 py-1 text-[12px] font-medium whitespace-nowrap text-white opacity-0 shadow-lg backdrop-blur-md transition-opacity duration-150',
                  'group-hover:opacity-100 group-focus-visible:opacity-100',
                  classNames.label,
                )}
                style={{ scale: 'calc(1 / var(--lg-dock-s))', transformOrigin: '50% 100%' }}
              >
                {item.label}
              </span>
            )}
            {item.active && <span aria-hidden="true" className={cn('absolute -bottom-[7px] left-1/2 size-1 -translate-x-1/2 rounded-full bg-current opacity-75', classNames.dot)} />}
          </Tag>
        );
      })}
    </GlassSurface>
  );
});
