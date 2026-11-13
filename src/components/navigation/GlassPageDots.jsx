import { forwardRef } from 'react';
import { colorVars, splitGlassProps } from '../../context.js';
import { useControllable } from '../../hooks/useControllable.js';
import { useLiquidGlass } from '../../hooks/useLiquidGlass';
import { cn } from '../../utils';

/**
 * Page indicator dots. The current dot stretches into a pill, and can fill up
 * as an autoplay progress bar. Click a dot or use the arrow keys to jump.
 * With many pages, only `maxDots` show and the edge dots shrink.
 *
 * @param {number} count
 * @param {number} [value] current index (0-based), controlled
 * @param {number} [defaultValue=0]
 * @param {(index: number) => void} [onChange]
 * @param {number} [maxDots=7]
 * @param {number} [dotSize=8] px
 * @param {number} [activeWidth=28] px width of the current pill (set to dotSize for plain dots)
 * @param {number} [gap=10] px
 * @param {number} [progressDuration] ms — fill the pill over this time (autoplay)
 * @param {boolean} [progressPaused]
 * @param {boolean} [surface=false] sit the dots on a glass capsule
 * @param {(n: number) => string} [getLabel] accessible name per dot, default "Page n"
 * @param {{ dot?, activeDot?, fill? }} [classNames]
 */
export const GlassPageDots = forwardRef(function GlassPageDots(props, forwardedRef) {
  const [glass, rest] = splitGlassProps(props);
  const {
    count = 0,
    value,
    defaultValue = 0,
    onChange,
    maxDots = 7,
    dotSize = 8,
    activeWidth = 28,
    gap = 10,
    progressDuration,
    progressPaused = false,
    surface = false,
    getLabel = (n) => `Page ${n}`,
    classNames = {},
    className,
    style,
    onPointerMove,
    onPointerLeave,
    ...dom
  } = rest;

  const [current, setCurrent] = useControllable(value, defaultValue, onChange);
  const index = Math.min(Math.max(0, current ?? 0), Math.max(0, count - 1));
  const g = useLiquidGlass({ thickness: 10, refraction: 40, ...glass, onPointerMove, onPointerLeave }, forwardedRef);

  const shown = Math.min(count, Math.max(3, maxDots));
  const start = Math.min(Math.max(0, index - Math.floor(shown / 2)), count - shown);
  const windowed = Array.from({ length: shown }, (_, i) => start + i);

  const go = (i) => setCurrent(Math.min(Math.max(0, i), count - 1));
  const onKeyDown = (e) => {
    const delta = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (delta) {
      e.preventDefault();
      go(index + delta);
    } else if (e.key === 'Home') go(0);
    else if (e.key === 'End') go(count - 1);
  };

  return (
    <div
      ref={surface ? g.ref : forwardedRef}
      role="group"
      className={cn('inline-flex items-center', surface && 'glass [--lg-radius:9999px] px-3', className)}
      style={{ ...colorVars(glass.colors), gap, ...(surface ? g.style : null), ...style }}
      onKeyDown={onKeyDown}
      {...(surface ? g.dataProps : null)}
      {...(surface ? g.handlers : null)}
      {...dom}
    >
      {surface && g.filter}
      {windowed.map((i) => {
        const active = i === index;
        const edge = count > shown && ((i === start && start > 0) || (i === start + shown - 1 && start + shown < count));
        return (
          <button
            key={i}
            type="button"
            aria-label={getLabel(i + 1)}
            aria-current={active ? 'true' : undefined}
            tabIndex={active ? 0 : -1}
            onClick={() => go(i)}
            className="group/dot grid h-6 cursor-pointer appearance-none place-items-center border-0 bg-transparent p-0 focus-visible:outline-none"
          >
            <span
              className={cn(
                'relative block overflow-hidden rounded-full bg-(--lg-dot) transition-[width,scale,background-color] duration-500 ease-(--lg-spring)',
                'group-hover/dot:bg-(--lg-dot-hover) group-focus-visible/dot:outline-2 group-focus-visible/dot:outline-offset-2 group-focus-visible/dot:outline-(--lg-text)',
                'motion-reduce:transition-none',
                classNames.dot,
                active && !progressDuration && 'bg-(--lg-dot-active) group-hover/dot:bg-(--lg-dot-active)',
                active && classNames.activeDot,
              )}
              style={{ width: active ? activeWidth : dotSize, height: dotSize, scale: edge ? 0.6 : 1 }}
            >
              {active && progressDuration ? (
                <span
                  key={`${index}-${progressDuration}`}
                  className={cn('lg-dot-fill absolute inset-0 origin-left rounded-full bg-(--lg-dot-active)', classNames.fill)}
                  style={{ animationDuration: `${progressDuration}ms`, animationPlayState: progressPaused ? 'paused' : 'running' }}
                />
              ) : null}
            </span>
          </button>
        );
      })}
    </div>
  );
});
