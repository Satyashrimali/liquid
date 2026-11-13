import { forwardRef, useId, useRef } from 'react';
import { colorVars, splitGlassProps } from '../../context.js';
import { useControllable } from '../../hooks/useControllable.js';
import { useLiquidGlass } from '../../hooks/useLiquidGlass';
import { cn } from '../../utils';
import { Field } from './Field';

const SIZES = {
  sm: { box: 'min-h-9 gap-2 px-2.5 text-[13px]', radius: 10 },
  md: { box: 'min-h-11 gap-2.5 px-3.5 text-[15px]', radius: 14 },
  lg: { box: 'min-h-13 gap-3 px-4 text-[17px]', radius: 16 },
};

export const TEXT_FIELD_LABELS = { clear: 'Clear' };

const CLEAR_ICON = (
  <svg viewBox="0 0 24 24" width="0.95em" height="0.95em" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
    <path d="M7 7l10 10M17 7 7 17" />
  </svg>
);

/**
 * Text input on glass: label, description, error, icons or add-ons on either
 * side, clear button, character count. Set `multiline` for a textarea.
 * The ref and every unlisted prop (name, type, placeholder, autoComplete,
 * maxLength, onFocus…) go to the native input, so it works in plain forms.
 *
 * @param {string} [value] / [defaultValue] controlled or not
 * @param {(value: string, event?: Event) => void} [onChange]
 * @param {import('react').ReactNode} [label]
 * @param {import('react').ReactNode} [description] help text under the field
 * @param {import('react').ReactNode} [error] replaces the description, marks the field invalid
 * @param {import('react').ReactNode} [leading] / [trailing] icon, unit or button inside the field
 * @param {boolean} [clearable] show a clear button while there is text
 * @param {boolean} [showCount] character count (with maxLength: "12 / 80")
 * @param {boolean} [multiline] render a textarea; `rows` sets its height
 * @param {boolean} [autoGrow] multiline: grow with the content
 * @param {'top'|'left'} [labelPosition='top']
 * @param {'sm'|'md'|'lg'} [size='md']
 * @param {boolean} [required] / [disabled] / [readOnly]
 * @param {object} [colors] { background, text, muted, accent (focus ring), border }
 * @param {Partial<typeof TEXT_FIELD_LABELS>} [labels]
 * @param {{ root?, label?, required?, field?, input?, leading?, trailing?, clear?, description?, error?, count? }} [classNames]
 * Plus every glass setting, applied to the field box (variant="clear" = outline).
 */
export const GlassTextField = forwardRef(function GlassTextField(props, forwardedRef) {
  const [glass, rest] = splitGlassProps(props);
  const {
    value,
    defaultValue,
    onChange,
    label,
    description,
    error,
    leading,
    trailing,
    clearable = false,
    showCount = false,
    multiline = false,
    autoGrow = false,
    labelPosition = 'top',
    size = 'md',
    required,
    disabled,
    readOnly,
    id: idProp,
    labels,
    classNames = {},
    className,
    style,
    ...dom
  } = rest;

  const S = SIZES[size] ?? SIZES.md;
  const L = { ...TEXT_FIELD_LABELS, ...labels };
  const autoId = useId();
  const id = idProp ?? autoId;
  const messageId = `${id}-msg`;
  const input = useRef(null);
  const [text, setText] = useControllable(value, defaultValue ?? '');
  const g = useLiquidGlass({ thickness: 8, refraction: 30, shadow: 0.25, radius: S.radius, ...glass });

  const change = (next, event) => {
    setText(next);
    onChange?.(next, event);
  };

  const setInput = (el) => {
    input.current = el;
    if (typeof forwardedRef === 'function') forwardedRef(el);
    else if (forwardedRef) forwardedRef.current = el;
  };

  const Input = multiline ? 'textarea' : 'input';
  const filled = String(text ?? '').length > 0;

  return (
    <Field
      label={label}
      labelFor={id}
      description={description}
      error={error}
      messageId={messageId}
      required={required}
      labelPosition={labelPosition}
      classNames={classNames}
      className={className}
      style={{ ...colorVars(glass.colors), ...style }}
      end={
        showCount && (
          <span className={cn('ml-auto shrink-0 text-(--lg-muted) tabular-nums', classNames.count)}>
            {String(text ?? '').length}
            {dom.maxLength != null && ` / ${dom.maxLength}`}
          </span>
        )
      }
    >
      <div
        ref={g.ref}
        data-invalid={error ? '' : undefined}
        className={cn(
          'glass flex w-full min-w-0 cursor-text outline-2 outline-offset-1 outline-transparent transition-[outline-color] duration-200',
          'focus-within:outline-(--lg-accent) data-invalid:outline-(--lg-negative)',
          multiline ? 'items-start' : 'items-center',
          disabled && 'pointer-events-none opacity-50',
          S.box,
          classNames.field,
        )}
        style={{ ...g.style, color: 'inherit' }}
        {...g.dataProps}
        {...g.handlers}
        onPointerDown={(e) => {
          // Pressing the padding or an icon focuses the input.
          if (e.target === e.currentTarget) {
            e.preventDefault();
            input.current?.focus();
          }
        }}
      >
        {g.filter}
        {leading != null && <span className={cn('flex shrink-0 items-center gap-1.5 text-(--lg-muted) [&_svg]:size-[1.2em]', multiline && 'pt-[0.7em]', classNames.leading)}>{leading}</span>}
        <Input
          ref={setInput}
          id={id}
          value={text ?? ''}
          disabled={disabled}
          readOnly={readOnly}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || description ? messageId : undefined}
          {...dom}
          onChange={(e) => change(e.target.value, e)}
          className={cn(
            'lg-input m-0 min-w-0 flex-1 appearance-none border-0 bg-transparent p-0 font-[inherit] text-inherit outline-none placeholder:text-(--lg-muted)',
            multiline && 'resize-none py-[0.7em] leading-snug',
            autoGrow && '[field-sizing:content]',
            classNames.input,
          )}
        />
        {clearable && filled && !disabled && !readOnly && (
          <button
            type="button"
            aria-label={L.clear}
            onClick={() => {
              change('');
              input.current?.focus();
            }}
            className={cn(
              'grid size-[1.6em] shrink-0 cursor-pointer appearance-none place-items-center rounded-full border-0 bg-(--lg-field) p-0 text-inherit opacity-70',
              'transition-opacity hover:opacity-100 focus-visible:outline-2 focus-visible:outline-current',
              multiline && 'mt-[0.55em]',
              classNames.clear,
            )}
          >
            {CLEAR_ICON}
          </button>
        )}
        {trailing != null && <span className={cn('flex shrink-0 items-center gap-1.5 text-(--lg-muted) [&_svg]:size-[1.2em]', multiline && 'pt-[0.7em]', classNames.trailing)}>{trailing}</span>}
      </div>
    </Field>
  );
});
