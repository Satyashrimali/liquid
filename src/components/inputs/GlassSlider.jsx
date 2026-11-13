import { forwardRef, useRef, useState } from 'react';
import { colorVars, splitGlassProps } from '../../context.js';
import { useLiquidGlass } from '../../hooks/useLiquidGlass';
import { cn } from '../../utils';

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

/**
 * Slider whose thumb becomes a liquid glass lens while you drag it
 * (Apple HIG: "the knob transforms into Liquid Glass during interaction").
 *
 * @param {number} [value] controlled value
 * @param {number} [defaultValue=50]
 * @param {number} [min=0]
 * @param {number} [max=100]
 * @param {number} [step=1]
 * @param {(value: number) => void} [onChange]
 */
export const GlassSlider = forwardRef(function GlassSlider(props, forwardedRef) {
  const [
    glass,
    { value, defaultValue = 50, min = 0, max = 100, step = 1, onChange, disabled, className, style, 'aria-label': ariaLabel, ...rest },
  ] = splitGlassProps(props);
  const [inner, setInner] = useState(defaultValue);
  const [dragging, setDragging] = useState(false);
  const trackRef = useRef(null);
  const current = value ?? inner;
  const pct = ((clamp(current, min, max) - min) / (max - min)) * 100;

  const thumb = useLiquidGlass({ thickness: 10, refraction: 40, chromatic: 0.4, blur: 0, ...glass });

  const commit = (v) => {
    const snapped = clamp(Math.round((v - min) / step) * step + min, min, max);
    const rounded = Number(snapped.toFixed(6));
    if (rounded === current) return;
    if (value === undefined) setInner(rounded);
    onChange?.(rounded);
  };

  const fromPointer = (clientX) => {
    const r = trackRef.current.getBoundingClientRect();
    commit(min + ((clientX - r.left) / r.width) * (max - min));
  };

  const onKeyDown = (e) => {
    const big = (max - min) / 10;
    const map = {
      ArrowRight: current + step,
      ArrowUp: current + step,
      ArrowLeft: current - step,
      ArrowDown: current - step,
      PageUp: current + big,
      PageDown: current - big,
      Home: min,
      End: max,
    };
    if (!(e.key in map)) return;
    e.preventDefault();
    commit(map[e.key]);
  };

  return (
    <div
      ref={forwardedRef}
      className={cn('relative flex h-10 w-full touch-none select-none items-center px-5', disabled && 'pointer-events-none opacity-45', className)}
      style={{ ...colorVars(glass.colors), ...style }}
      onPointerDown={(e) => {
        if (disabled) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        setDragging(true);
        fromPointer(e.clientX);
      }}
      onPointerMove={(e) => dragging && fromPointer(e.clientX)}
      onPointerUp={() => setDragging(false)}
      onPointerCancel={() => setDragging(false)}
      {...rest}
    >
      <div ref={trackRef} className="relative h-1.5 w-full rounded-full bg-(--lg-track)">
        <div className="absolute inset-y-0 left-0 rounded-full bg-(--lg-accent)" style={{ width: `${pct}%` }} />
        <span
          ref={thumb.ref}
          role="slider"
          tabIndex={disabled ? -1 : 0}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={current}
          aria-label={ariaLabel}
          onKeyDown={onKeyDown}
          data-active={dragging || undefined}
          className={cn(
            'glass lg-knob absolute top-1/2 h-6 w-10 -translate-x-1/2 -translate-y-1/2 cursor-grab [--lg-radius:9999px]',
            'transition-[scale] duration-500 ease-(--lg-spring) motion-reduce:transition-none',
            'data-active:scale-x-[1.6] data-active:scale-y-[1.5] data-active:cursor-grabbing',
            'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--lg-text)',
          )}
          style={{ ...thumb.style, left: `${pct}%` }}
          {...thumb.dataProps}
        >
          {thumb.filter}
        </span>
      </div>
    </div>
  );
});
