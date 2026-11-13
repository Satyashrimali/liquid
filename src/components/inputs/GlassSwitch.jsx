import { forwardRef, useEffect, useRef, useState } from 'react';
import { colorVars, splitGlassProps } from '../../context.js';
import { useLiquidGlass } from '../../hooks/useLiquidGlass';
import { cn } from '../../utils';

const TRAVEL = 24; // px the knob moves between off and on

/**
 * iOS-style toggle. Click it, or grab the knob and slide it.
 * Following Apple's HIG, the knob is solid at rest and turns into liquid
 * glass while it's pressed or moving.
 *
 * @param {boolean} [checked] controlled state
 * @param {boolean} [defaultChecked] uncontrolled initial state
 * @param {(checked: boolean) => void} [onChange]
 */
export const GlassSwitch = forwardRef(function GlassSwitch(props, forwardedRef) {
  const [glass, { checked, defaultChecked = false, onChange, disabled, className, style, ...rest }] = splitGlassProps(props);
  const [inner, setInner] = useState(defaultChecked);
  const on = checked ?? inner;
  const [active, setActive] = useState(false);
  const [dragX, setDragX] = useState(null); // knob offset while sliding, null at rest
  const timer = useRef();
  const drag = useRef(null);
  const suppressClick = useRef(false);

  const knob = useLiquidGlass({ thickness: 10, refraction: 35, chromatic: 0.35, blur: 0, ...glass });

  useEffect(() => () => clearTimeout(timer.current), []);

  const settle = (delay = 420) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setActive(false), delay);
  };

  const set = (next) => {
    if (next === on) return;
    if (checked === undefined) setInner(next);
    onChange?.(next);
  };

  return (
    <button
      ref={forwardedRef}
      type="button"
      role="switch"
      aria-checked={on}
      disabled={disabled}
      onClick={() => {
        if (suppressClick.current) {
          suppressClick.current = false;
          return;
        }
        if (disabled) return;
        set(!on);
        setActive(true);
        settle();
      }}
      onPointerDown={(e) => {
        if (disabled || e.button !== 0) return;
        clearTimeout(timer.current);
        suppressClick.current = false;
        setActive(true);
        drag.current = { x0: e.clientX, id: e.pointerId, base: on ? TRAVEL : 0, moved: false, x: on ? TRAVEL : 0 };
      }}
      onPointerMove={(e) => {
        const d = drag.current;
        if (!d) return;
        const dx = e.clientX - d.x0;
        if (!d.moved) {
          if (Math.abs(dx) < 3) return;
          d.moved = true;
          e.currentTarget.setPointerCapture(d.id);
        }
        d.x = Math.min(TRAVEL, Math.max(0, d.base + dx));
        setDragX(d.x);
      }}
      onPointerUp={() => {
        const d = drag.current;
        drag.current = null;
        if (d?.moved) {
          suppressClick.current = true;
          set(d.x > TRAVEL / 2);
          setDragX(null);
        }
        settle(d?.moved ? 300 : 420);
      }}
      onPointerCancel={() => {
        drag.current = null;
        setDragX(null);
        settle(200);
      }}
      className={cn(
        'relative inline-flex h-8 w-[68px] shrink-0 cursor-pointer touch-pan-y appearance-none items-center rounded-full border-0 p-0',
        'transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-45',
        'focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-(--lg-text)',
        (dragX != null ? dragX > TRAVEL / 2 : on) ? 'bg-(--lg-switch-on)' : 'bg-(--lg-track)',
        className,
      )}
      style={{ ...colorVars(glass.colors), ...style }}
      {...rest}
    >
      <span
        ref={knob.ref}
        aria-hidden="true"
        data-active={active || undefined}
        className={cn(
          'glass lg-knob absolute left-[3px] top-[3px] h-[26px] w-[38px] [--lg-radius:9999px]',
          'transition-[translate,scale] duration-500 ease-(--lg-spring) motion-reduce:transition-none',
          on ? 'translate-x-[24px]' : 'translate-x-0',
          'data-active:scale-x-[1.45] data-active:scale-y-[1.35]',
        )}
        // While sliding, the knob follows the pointer exactly (no translate transition).
        style={dragX != null ? { ...knob.style, translate: `${dragX}px 0`, transitionProperty: 'scale' } : knob.style}
        {...knob.dataProps}
      >
        {knob.filter}
      </span>
    </button>
  );
});
