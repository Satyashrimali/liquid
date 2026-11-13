import { forwardRef } from 'react';
import { useControllable } from '../../hooks/useControllable.js';
import { cn } from '../../utils';
import { GlassTextField } from './GlassTextField';

export const NUMBER_FIELD_LABELS = { decrease: 'Decrease', increase: 'Increase', clear: 'Clear' };

const ICON = { viewBox: '0 0 24 24', width: '1em', height: '1em', fill: 'none', stroke: 'currentColor', strokeWidth: 2.6, strokeLinecap: 'round', 'aria-hidden': true };
const MINUS_ICON = (
  <svg {...ICON}>
    <path d="M5 12h14" />
  </svg>
);
const PLUS_ICON = (
  <svg {...ICON}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

const STEP_BUTTON =
  'grid size-[1.9em] shrink-0 cursor-pointer appearance-none place-items-center rounded-full border-0 bg-(--lg-field) p-0 text-inherit ' +
  'transition-[background-color,opacity] duration-200 hover:bg-(--lg-active-fill) disabled:cursor-not-allowed disabled:opacity-35';

const decimals = (n) => (String(n).split('.')[1] ?? '').length;

/**
 * Number input with − / + buttons. Arrow keys step too; the value is kept
 * inside min / max. Empty is `null`.
 *
 * @param {number|null} [value] / [defaultValue] controlled or not
 * @param {(value: number|null) => void} [onChange]
 * @param {number} [min] / [max]
 * @param {number} [step=1]
 * @param {'sides'|'end'|'none'} [controls='sides'] where the − / + buttons sit
 * @param {import('react').ReactNode} [leading] / [trailing] unit or symbol, e.g. "$" or "kg"
 * @param {Partial<typeof NUMBER_FIELD_LABELS>} [labels]
 * @param {{ stepper?, ...GlassTextField classNames }} [classNames]
 * Plus every GlassTextField prop (label, description, error, size, colors…) and glass setting.
 */
export const GlassNumberField = forwardRef(function GlassNumberField(
  { value, defaultValue, onChange, min, max, step = 1, controls = 'sides', leading, trailing, labels, disabled, readOnly, classNames = {}, onBlur, ...rest },
  ref,
) {
  const L = { ...NUMBER_FIELD_LABELS, ...labels };
  const [num, setNum] = useControllable(value, defaultValue ?? null, onChange);
  const clamp = (v) => Math.min(max ?? Infinity, Math.max(min ?? -Infinity, v));
  const bump = (dir) => {
    if (num == null) return setNum(clamp(min ?? 0));
    setNum(clamp(Number((num + dir * step).toFixed(Math.max(decimals(step), decimals(num))))));
  };

  const button = (dir) => (
    <button
      type="button"
      tabIndex={-1}
      aria-label={dir < 0 ? L.decrease : L.increase}
      disabled={disabled || readOnly || (num != null && (dir < 0 ? min != null && num <= min : max != null && num >= max))}
      onClick={() => bump(dir)}
      className={cn(STEP_BUTTON, classNames.stepper)}
    >
      {dir < 0 ? MINUS_ICON : PLUS_ICON}
    </button>
  );

  return (
    <GlassTextField
      ref={ref}
      type="number"
      inputMode="decimal"
      min={min}
      max={max}
      step={step}
      disabled={disabled}
      readOnly={readOnly}
      labels={L}
      {...rest}
      value={num ?? ''}
      onChange={(_, e) => {
        const n = e ? e.target.valueAsNumber : NaN;
        setNum(Number.isNaN(n) ? null : n);
      }}
      onBlur={(e) => {
        onBlur?.(e);
        if (num != null && clamp(num) !== num) setNum(clamp(num));
      }}
      leading={
        controls === 'sides' || leading != null ? (
          <>
            {controls === 'sides' && button(-1)}
            {leading}
          </>
        ) : undefined
      }
      trailing={
        controls !== 'none' || trailing != null ? (
          <>
            {trailing}
            {controls === 'end' && button(-1)}
            {controls !== 'none' && button(1)}
          </>
        ) : undefined
      }
      classNames={{ ...classNames, input: cn('lg-no-spin tabular-nums', controls === 'sides' && 'text-center', classNames.input) }}
    />
  );
});
