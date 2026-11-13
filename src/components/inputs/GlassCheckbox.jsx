import { forwardRef, useCallback, useEffect, useRef } from 'react';
import { colorVars } from '../../context.js';
import { useControllable } from '../../hooks/useControllable.js';
import { cn } from '../../utils';

const SIZES = { sm: 'size-4', md: 'size-[18px]', lg: 'size-6' };

/**
 * Checkbox with an optional label and description. Solid at rest, filled with
 * the accent when checked. Kept lightweight (no lens filter) so it can sit in
 * every row of a table.
 *
 * @param {boolean} [checked] controlled state
 * @param {boolean} [defaultChecked=false]
 * @param {boolean} [indeterminate] shows a dash ("some selected")
 * @param {(checked: boolean) => void} [onChange]
 * @param {'sm'|'md'|'lg'} [size='md']
 * @param {import('react').ReactNode} [label]
 * @param {import('react').ReactNode} [description]
 * @param {object} [colors] e.g. { accent, onAccent, track, text, muted }
 * @param {{ root?, box?, input?, icon?, label?, description? }} [classNames]
 */
export const GlassCheckbox = forwardRef(function GlassCheckbox(
  { checked, defaultChecked = false, indeterminate = false, onChange, disabled, size = 'md', label, description, colors, className, classNames = {}, style, ...rest },
  forwardedRef,
) {
  const [on, setOn] = useControllable(checked, defaultChecked, onChange);
  const input = useRef(null);
  const ref = useCallback(
    (el) => {
      input.current = el;
      if (typeof forwardedRef === 'function') forwardedRef(el);
      else if (forwardedRef) forwardedRef.current = el;
    },
    [forwardedRef],
  );

  useEffect(() => {
    if (input.current) input.current.indeterminate = indeterminate;
  }, [indeterminate]);

  const filled = on || indeterminate;

  return (
    <label
      className={cn(
        'inline-flex items-start gap-2.5 select-none',
        disabled ? 'cursor-not-allowed opacity-45' : 'cursor-pointer',
        className,
        classNames.root,
      )}
      style={{ ...colorVars(colors), ...style }}
    >
      <span className={cn('relative inline-grid shrink-0 place-items-center', SIZES[size] ?? SIZES.md, (label || description) && 'mt-0.5', classNames.box)}>
        <input
          ref={ref}
          type="checkbox"
          checked={on}
          disabled={disabled}
          onChange={(e) => setOn(e.target.checked)}
          className={cn(
            'absolute inset-0 m-0 cursor-[inherit] appearance-none rounded-[30%] border-0',
            'bg-(--lg-track) shadow-[inset_0_0_0_1px_var(--lg-divider)] transition-colors duration-200',
            'checked:bg-(--lg-accent) checked:shadow-none indeterminate:bg-(--lg-accent) indeterminate:shadow-none',
            'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--lg-text)',
            classNames.input,
          )}
          {...rest}
        />
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={cn(
            'pointer-events-none relative size-[72%] text-(--lg-on-accent) transition-[opacity,scale] duration-300 ease-(--lg-spring)',
            filled ? 'scale-100 opacity-100' : 'scale-50 opacity-0',
            classNames.icon,
          )}
        >
          {indeterminate ? <path d="M6 12h12" /> : <path d="m5 12.5 4.5 4.5L19 7.5" />}
        </svg>
      </span>
      {(label || description) && (
        <span className="flex min-w-0 flex-col">
          {label && <span className={cn('text-[15px] leading-snug font-medium', classNames.label)}>{label}</span>}
          {description && <span className={cn('text-[13px] leading-snug text-(--lg-muted)', classNames.description)}>{description}</span>}
        </span>
      )}
    </label>
  );
});
