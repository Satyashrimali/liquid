import { forwardRef, useId } from 'react';
import { colorVars, splitGlassProps } from '../../context.js';
import { useControllable } from '../../hooks/useControllable.js';
import { cn } from '../../utils';
import { Field } from './Field';
import { SurfaceOrDiv } from '../shared/SurfaceOrDiv';

const SIZES = {
  sm: { dot: 'size-4', label: 'text-[13px]', description: 'text-[12px]' },
  md: { dot: 'size-[18px]', label: 'text-[15px]', description: 'text-[13px]' },
  lg: { dot: 'size-6', label: 'text-[17px]', description: 'text-[14px]' },
};

/**
 * Pick one option. Plain radio buttons, or each option on its own card.
 * Built on native radio inputs: arrow keys, forms and screen readers just work.
 *
 * Option shape: { value, label, description?, disabled?, color?, className?, style? }
 *   color = this option's own accent when selected.
 *
 * @param {object[]} options
 * @param {string} [value] / [defaultValue] / [onChange] selected value, controlled or not
 * @param {string} [name] form field name (generated if omitted)
 * @param {import('react').ReactNode} [label] group label
 * @param {import('react').ReactNode} [description] / [error]
 * @param {'vertical'|'horizontal'} [orientation='vertical']
 * @param {'plain'|'card'} [appearance='plain'] card = each option on its own surface, outlined when selected
 * @param {'left'|'right'} [controlPosition='left'] side the radio dot sits on
 * @param {'sm'|'md'|'lg'} [size='md']
 * @param {boolean} [required] / [disabled]
 * @param {object} [colors] { accent, onAccent, track, text, muted, background (cards) }
 * @param {{ root?, label?, required?, list?, option?, control?, input?, dot?, text?, optionLabel?, optionDescription?, description?, error? }} [classNames]
 * Plus every glass setting, applied to the cards.
 */
export const GlassRadioGroup = forwardRef(function GlassRadioGroup(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const {
    options = [],
    value,
    defaultValue,
    onChange,
    name,
    label,
    description,
    error,
    orientation = 'vertical',
    appearance = 'plain',
    controlPosition = 'left',
    size = 'md',
    required,
    disabled,
    classNames = {},
    className,
    style,
    ...dom
  } = rest;

  const S = SIZES[size] ?? SIZES.md;
  const id = useId();
  const [selected, setSelected] = useControllable(value, defaultValue ?? null, onChange);
  const card = appearance === 'card';
  const horizontal = orientation === 'horizontal';

  return (
    <Field
      rootRef={ref}
      label={label}
      labelId={`${id}-label`}
      description={description}
      error={error}
      messageId={`${id}-msg`}
      required={required}
      classNames={classNames}
      className={className}
      style={{ ...colorVars(glass.colors), ...style }}
    >
      <div
        role="radiogroup"
        aria-labelledby={label != null ? `${id}-label` : undefined}
        aria-describedby={error || description ? `${id}-msg` : undefined}
        aria-invalid={error ? true : undefined}
        className={cn('flex min-w-0', horizontal ? 'flex-row flex-wrap' : 'flex-col', card ? 'gap-2.5' : horizontal ? 'gap-x-6 gap-y-3' : 'gap-3', classNames.list)}
        {...dom}
      >
        {options.map((option) => {
          const checked = option.value === selected;
          const off = disabled || option.disabled;
          return (
            <SurfaceOrDiv
              key={option.value}
              as="label"
              surface={card}
              thickness={10}
              refraction={35}
              shadow={0.3}
              radius={16}
              {...glass}
              data-checked={checked || undefined}
              className={cn(
                'flex min-w-0 items-start gap-2.5 select-none',
                controlPosition === 'right' && 'flex-row-reverse justify-between',
                off ? 'cursor-not-allowed opacity-45' : 'cursor-pointer',
                card && 'p-3.5 outline-2 -outline-offset-2 outline-transparent transition-[outline-color] duration-200 data-checked:outline-(--lg-accent)',
                card && horizontal && 'min-w-36 flex-1',
                classNames.option,
                option.className,
              )}
              style={{ ...(option.color ? { '--lg-accent': option.color } : null), ...(card ? { color: 'inherit' } : null), ...option.style }}
            >
              <span className={cn('relative mt-[0.12em] inline-grid shrink-0 place-items-center', S.dot, classNames.control)}>
                <input
                  type="radio"
                  name={name ?? id}
                  value={option.value}
                  checked={checked}
                  disabled={off}
                  required={required}
                  onChange={() => setSelected(option.value)}
                  className={cn(
                    'absolute inset-0 m-0 cursor-[inherit] appearance-none rounded-full border-0',
                    'bg-(--lg-track) shadow-[inset_0_0_0_1px_var(--lg-divider)] transition-colors duration-200',
                    'checked:bg-(--lg-accent) checked:shadow-none',
                    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--lg-text)',
                    classNames.input,
                  )}
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    'pointer-events-none relative size-[42%] rounded-full bg-(--lg-on-accent) transition-[scale,opacity] duration-300 ease-(--lg-spring) motion-reduce:transition-none',
                    checked ? 'scale-100 opacity-100' : 'scale-0 opacity-0',
                    classNames.dot,
                  )}
                />
              </span>
              <span className={cn('flex min-w-0 flex-col', classNames.text)}>
                <span className={cn('leading-snug font-medium', S.label, classNames.optionLabel)}>{option.label ?? option.value}</span>
                {option.description && <span className={cn('leading-snug text-(--lg-muted)', S.description, classNames.optionDescription)}>{option.description}</span>}
              </span>
            </SurfaceOrDiv>
          );
        })}
      </div>
    </Field>
  );
});
