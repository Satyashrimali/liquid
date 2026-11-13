import { forwardRef, useRef } from 'react';
import { colorVars, splitGlassProps } from '../../context.js';
import { useControllable } from '../../hooks/useControllable.js';
import { cn } from '../../utils';
import { SurfaceOrDiv } from '../shared/SurfaceOrDiv';

const CHECK = (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

const SIZES = { sm: { label: 'text-[12.5px]', gap: 'gap-2' }, md: { label: 'text-[14px]', gap: 'gap-3' }, lg: { label: 'text-[15px]', gap: 'gap-4' } };

/**
 * Pick one option by its picture: a row of preview cards with a label under
 * each, like Light / Match system / Dark in an appearance setting, chat
 * styles or plan tiers. The picked card gets an accent ring and a check.
 * A radio group underneath: arrow keys move and pick, Tab leaves the group.
 *
 * Option shape: { value, label, preview?, description?, disabled? }
 *
 * @param {object[]} options
 * @param {string} [value] / [defaultValue] / [onChange] picked value, controlled or not
 * @param {import('react').ReactNode} [label] group name (also its accessible name)
 * @param {string} [aria-label] accessible name when there is no visible label
 * @param {number} [columns] fixed columns (default: as many as fit, at least `minWidth` px wide)
 * @param {number} [minWidth=150] smallest card width when columns is not set
 * @param {string} [aspectRatio='16 / 10'] shape of the preview area
 * @param {'below'|'inside'} [labelPosition='below'] label under the card or inside it, under the preview
 * @param {boolean} [check=true] check badge on the picked card
 * @param {'sm'|'md'|'lg'} [size='md']
 * @param {object} [colors] { accent (ring), text, muted, border, background (card) }
 * @param {{ root?, label?, list?, option?, card?, preview?, optionLabel?, description?, check? }} [classNames]
 * Plus every glass setting (each card is a glass surface; radius defaults to 16).
 */
export const GlassChoiceCards = forwardRef(function GlassChoiceCards(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const {
    options = [],
    value,
    defaultValue,
    onChange,
    label,
    columns,
    minWidth = 150,
    aspectRatio = '16 / 10',
    labelPosition = 'below',
    check = true,
    size = 'md',
    classNames = {},
    className,
    style,
    'aria-label': ariaLabel,
    ...dom
  } = rest;

  const S = SIZES[size] ?? SIZES.md;
  const [picked, setPicked] = useControllable(value, defaultValue ?? options.find((o) => !o.disabled)?.value ?? null, onChange);
  const list = useRef(null);
  const enabled = options.filter((o) => !o.disabled);
  const focusValue = enabled.some((o) => o.value === picked) ? picked : enabled[0]?.value;

  const onKeyDown = (e) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    const edge = { Home: 0, End: enabled.length - 1 }[e.key];
    if (step === undefined && edge === undefined) return;
    e.preventDefault();
    const i = enabled.findIndex((o) => o.value === picked);
    const next = enabled[edge ?? (i + step + enabled.length) % enabled.length];
    if (!next) return;
    setPicked(next.value);
    list.current?.querySelector(`[data-value="${CSS.escape(String(next.value))}"]`)?.focus();
  };

  return (
    <div ref={ref} className={cn('flex min-w-0 flex-col gap-2 text-(--lg-text)', classNames.root, className)} style={{ ...colorVars(glass.colors), ...style }} {...dom}>
      {label != null && <div className={cn('text-[14px] font-medium', classNames.label)}>{label}</div>}
      <div
        ref={list}
        role="radiogroup"
        aria-label={ariaLabel ?? (typeof label === 'string' ? label : undefined)}
        onKeyDown={onKeyDown}
        className={cn('grid', S.gap, classNames.list)}
        style={{ gridTemplateColumns: columns ? `repeat(${columns}, minmax(0, 1fr))` : `repeat(auto-fit, minmax(min(${minWidth}px, 100%), 1fr))` }}
      >
        {options.map((o) => {
          const selected = o.value === picked;
          const text = (
            <span className={cn('flex flex-col items-center gap-0.5 text-center', labelPosition === 'inside' && 'px-3 pb-3')}>
              <span className={cn('font-medium', S.label, classNames.optionLabel)}>{o.label}</span>
              {o.description != null && <span className={cn('text-[0.86em] text-(--lg-muted)', classNames.description)}>{o.description}</span>}
            </span>
          );
          return (
            <button
              key={o.value}
              type="button"
              role="radio"
              data-value={o.value}
              aria-checked={selected}
              disabled={o.disabled}
              tabIndex={o.value === focusValue ? 0 : -1}
              onClick={() => setPicked(o.value)}
              className={cn(
                'group/choice flex min-w-0 cursor-pointer appearance-none flex-col gap-2 border-0 bg-transparent p-0 text-left font-[inherit] text-inherit outline-none disabled:cursor-not-allowed disabled:opacity-40',
                classNames.option,
              )}
            >
              <SurfaceOrDiv
                surface
                {...glass}
                radius={glass.radius ?? 16}
                className={cn(
                  'relative flex w-full flex-col overflow-hidden transition-shadow duration-200',
                  'shadow-[0_0_0_1px_var(--lg-solid-border)] group-hover/choice:shadow-[0_0_0_1px_color-mix(in_srgb,currentColor_35%,transparent)]',
                  'group-focus-visible/choice:shadow-[0_0_0_2px_var(--lg-accent),0_0_0_5px_color-mix(in_srgb,var(--lg-accent)_30%,transparent)]',
                  selected && 'shadow-[0_0_0_2px_var(--lg-accent)]! group-hover/choice:shadow-[0_0_0_2px_var(--lg-accent)]!',
                  classNames.card,
                )}
              >
                <span className={cn('relative block w-full overflow-hidden', classNames.preview)} style={{ aspectRatio }}>
                  {o.preview}
                </span>
                {labelPosition === 'inside' && text}
                {check && selected && (
                  <span
                    aria-hidden="true"
                    className={cn('absolute top-2 right-2 grid size-5 place-items-center rounded-full bg-(--lg-accent) text-(--lg-on-accent) text-[11px] shadow', classNames.check)}
                  >
                    {CHECK}
                  </span>
                )}
              </SurfaceOrDiv>
              {labelPosition === 'below' && text}
            </button>
          );
        })}
      </div>
    </div>
  );
});
