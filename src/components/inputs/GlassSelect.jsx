import { forwardRef, useEffect, useId, useRef, useState } from 'react';
import { colorVars, splitGlassProps } from '../../context.js';
import { useControllable } from '../../hooks/useControllable.js';
import { useLiquidGlass } from '../../hooks/useLiquidGlass';
import { usePopover } from '../../hooks/usePopover.js';
import { cn } from '../../utils';
import { GlassSurface } from '../surfaces/GlassSurface';
import { Field } from './Field';

const SIZES = {
  sm: { box: 'min-h-9 gap-2 px-2.5', text: 'text-[13px]', radius: 10, option: 'gap-2 px-2 py-1.5 text-[13px] rounded-[7px]' },
  md: { box: 'min-h-11 gap-2.5 px-3.5', text: 'text-[15px]', radius: 14, option: 'gap-2.5 px-2.5 py-2 text-[14px] rounded-[10px]' },
  lg: { box: 'min-h-13 gap-3 px-4', text: 'text-[17px]', radius: 16, option: 'gap-3 px-3 py-2.5 text-[16px] rounded-[12px]' },
};

export const SELECT_LABELS = { placeholder: 'Select…', search: 'Search', empty: 'No results', clear: 'Clear', selected: (count) => `${count} selected` };

const svg = (d, w = 2.4) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);
const CHEVRON = svg('m6 9 6 6 6-6');
const CHECK = svg('m5 12.5 4.5 4.5L19 7.5', 2.6);
const CLEAR = svg('M7 7l10 10M17 7 7 17', 2.6);

const normalize = (o) => (o !== null && typeof o === 'object' ? o : { value: o, label: String(o) });
const textOf = (o) => o.textValue ?? (typeof o.label === 'string' || typeof o.label === 'number' ? String(o.label) : String(o.value));

/**
 * Pick one (or several) options from a glass list that opens under the field.
 * Type to search with `searchable`. Keyboard: arrows / Home / End move,
 * Enter picks, Escape closes. Options can have icons, descriptions, groups,
 * a colour, or be disabled. Pass `name` to submit it in a plain form.
 *
 * Option shape (or just a string / number): { value, label?, description?, icon?, group?, disabled?,
 *   textValue? (used for search when label is not text), color?, className?, style? }
 *
 * @param {Array<object|string|number>} options
 * @param {*} [value] / [defaultValue] the picked value (an array with `multiple`), controlled or not
 * @param {(value) => void} [onChange]
 * @param {boolean} [multiple] pick several; the list stays open
 * @param {boolean} [searchable] filter box at the top of the list
 * @param {(option, query) => boolean} [filterOption] custom search match
 * @param {boolean} [clearable] × to empty the selection
 * @param {import('react').ReactNode} [placeholder]
 * @param {import('react').ReactNode} [label] / [description] / [error] / [leading]
 * @param {'top'|'left'} [labelPosition='top']
 * @param {'sm'|'md'|'lg'} [size='md']
 * @param {boolean} [required] / [disabled]
 * @param {string} [name] adds hidden inputs with the value(s) for forms
 * @param {boolean} [open] / [defaultOpen] / [onOpenChange] the list, controlled or not
 * @param {string} [placement='bottom-start'] where the list opens; flips up when there's no room below
 * @param {number} [maxHeight=320] list height in px before it scrolls
 * @param {(option, state: { selected, active }) => import('react').ReactNode} [renderOption]
 * @param {(picked) => import('react').ReactNode} [renderValue] what the field shows (the option, or an array with `multiple`)
 * @param {object} [colors] { background, text, muted, accent (focus ring, checkboxes), hover (highlighted option), field, border }
 * @param {Partial<typeof SELECT_LABELS>} [labels] placeholder, search, empty, clear, selected(count)
 * @param {{ root?, label?, required?, trigger?, value?, placeholder?, leading?, chevron?, clear?, popover?, panel?, search?, list?,
 *           group?, option?, optionIcon?, optionLabel?, optionDescription?, check?, empty?, description?, error? }} [classNames]
 * ref and other props go to the trigger button. Plus every glass setting, applied to the field and the list.
 */
export const GlassSelect = forwardRef(function GlassSelect(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const {
    options: rawOptions = [],
    value,
    defaultValue,
    onChange,
    multiple = false,
    searchable = false,
    filterOption,
    clearable = false,
    placeholder,
    label,
    description,
    error,
    leading,
    labelPosition = 'top',
    size = 'md',
    required,
    disabled,
    name,
    open,
    defaultOpen = false,
    onOpenChange,
    placement = 'bottom-start',
    maxHeight = 320,
    renderOption,
    renderValue,
    id: idProp,
    labels,
    classNames = {},
    className,
    style,
    ...dom
  } = rest;

  const S = SIZES[size] ?? SIZES.md;
  const L = { ...SELECT_LABELS, ...labels };
  const autoId = useId();
  const id = idProp ?? autoId;
  const listId = `${id}-list`;
  const optionId = (i) => `${id}-opt-${i}`;
  const options = rawOptions.map(normalize);
  const [picked, setPicked] = useControllable(value, defaultValue ?? (multiple ? [] : null), onChange);
  const [isOpen, setOpen] = useControllable(open, defaultOpen, onOpenChange);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(-1);
  const search = useRef(null);
  const list = useRef(null);
  const g = useLiquidGlass({ thickness: 8, refraction: 30, shadow: 0.25, radius: S.radius, ...glass }, ref);

  const isPicked = (o) => (multiple ? (picked ?? []).includes(o.value) : picked === o.value);
  const chosen = options.filter(isPicked);
  const q = query.trim().toLowerCase();
  const shown = q ? options.filter((o) => (filterOption ? filterOption(o, query) : textOf(o).toLowerCase().includes(q))) : options;

  // Next enabled option from `from` in direction `step`, wrapping around.
  const move = (from, step) => {
    const n = shown.length;
    for (let k = 1; k <= n; k++) {
      const i = ((((from < 0 ? (step > 0 ? -1 : n) : from) + step * k) % n) + n) % n;
      if (!shown[i].disabled) return i;
    }
    return -1;
  };

  const focusTrigger = () => document.getElementById(id)?.focus();
  const close = (refocus = true) => {
    setOpen(false);
    setQuery('');
    if (refocus) focusTrigger();
  };

  const wrap = usePopover({ open: isOpen, anchorId: id, placement, offset: 6, matchWidth: true, onDismiss: (reason) => close(reason === 'escape') });

  // On open: highlight the picked option (or the first) and focus the search box or the list.
  useEffect(() => {
    if (!isOpen) return;
    const i = options.findIndex(isPicked);
    setActive(i >= 0 ? i : options.findIndex((o) => !o.disabled));
    (search.current ?? list.current)?.focus({ preventScroll: true });
  }, [isOpen]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (isOpen) document.getElementById(optionId(active))?.scrollIntoView({ block: 'nearest' });
  }, [active, isOpen]); // eslint-disable-line react-hooks/exhaustive-deps

  const choose = (o) => {
    if (o.disabled) return;
    if (!multiple) {
      setPicked(o.value);
      close();
    } else setPicked((prev) => ((prev ?? []).includes(o.value) ? prev.filter((v) => v !== o.value) : [...(prev ?? []), o.value]));
  };

  const onListKeyDown = (e) => {
    const inSearch = e.target === search.current;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => move(a, e.key === 'ArrowDown' ? 1 : -1));
    } else if ((e.key === 'Home' || e.key === 'End') && !inSearch) {
      e.preventDefault();
      setActive(e.key === 'Home' ? move(-1, 1) : move(shown.length, -1));
    } else if (e.key === 'Enter' || (e.key === ' ' && !inSearch)) {
      e.preventDefault();
      if (shown[active]) choose(shown[active]);
    } else if (e.key === 'Tab') close(false);
  };

  const valueNode =
    chosen.length === 0 ? (
      <span className={cn('truncate text-(--lg-muted)', classNames.placeholder)}>{placeholder ?? L.placeholder}</span>
    ) : renderValue ? (
      renderValue(multiple ? chosen : chosen[0])
    ) : multiple ? (
      <span className="truncate">{chosen.length > 2 ? L.selected(chosen.length) : chosen.map(textOf).join(', ')}</span>
    ) : (
      <>
        {chosen[0].icon != null && <span className="flex shrink-0 [&_svg]:size-[1.15em]">{chosen[0].icon}</span>}
        <span className="truncate">{chosen[0].label ?? textOf(chosen[0])}</span>
      </>
    );

  return (
    <Field
      label={label}
      labelFor={id}
      labelId={`${id}-label`}
      description={description}
      error={error}
      messageId={`${id}-msg`}
      required={required}
      labelPosition={labelPosition}
      classNames={classNames}
      className={className}
      style={{ ...colorVars(glass.colors), ...style }}
    >
      <div className={cn('relative flex w-full min-w-0', S.text)}>
        <button
          ref={g.ref}
          id={id}
          type="button"
          disabled={disabled}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-controls={listId}
          aria-labelledby={label != null ? `${id}-label ${id}` : undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || description ? `${id}-msg` : undefined}
          data-invalid={error ? '' : undefined}
          className={cn(
            'glass flex w-full min-w-0 cursor-pointer appearance-none items-center border-0 text-left font-[inherit] text-inherit',
            'outline-2 outline-offset-1 outline-transparent transition-[outline-color] duration-200 focus-visible:outline-(--lg-accent) data-invalid:outline-(--lg-negative)',
            'disabled:cursor-not-allowed disabled:opacity-50',
            S.box,
            clearable && chosen.length > 0 && 'pr-[3.4em]',
            classNames.trigger,
          )}
          style={{ ...g.style, color: 'inherit' }}
          {...g.dataProps}
          {...g.handlers}
          {...dom}
          onClick={(e) => {
            dom.onClick?.(e);
            if (isOpen) close();
            else setOpen(true);
          }}
          onKeyDown={(e) => {
            dom.onKeyDown?.(e);
            if (!isOpen && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
              e.preventDefault();
              setOpen(true);
            }
          }}
        >
          {g.filter}
          {leading != null && <span className={cn('flex shrink-0 text-(--lg-muted) [&_svg]:size-[1.2em]', classNames.leading)}>{leading}</span>}
          <span className={cn('flex min-w-0 flex-1 items-center gap-2', classNames.value)}>{valueNode}</span>
          <span className={cn('flex shrink-0 text-(--lg-muted) transition-transform duration-200', isOpen && 'rotate-180', classNames.chevron)}>{CHEVRON}</span>
        </button>
        {clearable && chosen.length > 0 && !disabled && (
          <button
            type="button"
            aria-label={L.clear}
            onClick={() => {
              setPicked(multiple ? [] : null);
              focusTrigger();
            }}
            className={cn(
              'absolute top-1/2 right-[2.2em] grid size-[1.5em] -translate-y-1/2 cursor-pointer appearance-none place-items-center rounded-full border-0 bg-(--lg-field) p-0 text-[0.85em] text-inherit',
              'opacity-70 transition-opacity hover:opacity-100 focus-visible:outline-2 focus-visible:outline-current',
              classNames.clear,
            )}
          >
            {CLEAR}
          </button>
        )}
        {name != null && (multiple ? (picked ?? []) : [picked ?? '']).map((v) => <input key={String(v)} type="hidden" name={name} value={v} />)}
      </div>

      <div ref={wrap} popover="manual" className={cn('lg-floating', classNames.popover)}>
        <GlassSurface {...glass} radius={glass.radius ?? S.radius + 2} className={cn('lg-pop-in flex flex-col p-1.5 text-(--lg-text)', classNames.panel)}>
          {searchable && (
            <input
              ref={search}
              type="text"
              role="combobox"
              aria-label={L.search}
              aria-controls={listId}
              aria-expanded={isOpen}
              aria-autocomplete="list"
              aria-activedescendant={shown[active] ? optionId(active) : undefined}
              placeholder={L.search}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
              }}
              onKeyDown={onListKeyDown}
              className={cn(
                'lg-input mb-1.5 h-9 w-full shrink-0 rounded-[10px] border-0 bg-(--lg-field) px-3 font-[inherit] text-[14px] text-inherit outline-none placeholder:text-(--lg-muted)',
                classNames.search,
              )}
            />
          )}
          <ul
            ref={list}
            id={listId}
            role="listbox"
            tabIndex={-1}
            aria-multiselectable={multiple || undefined}
            aria-labelledby={label != null ? `${id}-label` : undefined}
            aria-activedescendant={!searchable && shown[active] ? optionId(active) : undefined}
            onKeyDown={searchable ? undefined : onListKeyDown}
            className={cn('m-0 flex list-none flex-col gap-0.5 overflow-y-auto p-0 outline-none', classNames.list)}
            style={{ maxHeight: `min(${maxHeight}px, var(--lg-available-height, ${maxHeight}px) - ${searchable ? 56 : 14}px)` }}
          >
            {shown.length === 0 && (
              <li role="presentation" className={cn('px-3 py-2 text-[14px] text-(--lg-muted)', classNames.empty)}>
                {L.empty}
              </li>
            )}
            {shown.map((o, i) => {
              const on = isPicked(o);
              const heading = o.group != null && o.group !== shown[i - 1]?.group;
              return [
                heading && (
                  <li key={`g-${o.group}`} role="presentation" className={cn('px-2.5 pt-2 pb-1 text-[12px] font-medium text-(--lg-muted)', classNames.group)}>
                    {o.group}
                  </li>
                ),
                <li
                  key={String(o.value)}
                  id={optionId(i)}
                  role="option"
                  aria-selected={on}
                  aria-disabled={o.disabled || undefined}
                  data-active={i === active || undefined}
                  onPointerMove={() => !o.disabled && active !== i && setActive(i)}
                  onMouseDown={(e) => e.preventDefault()} // keep focus in the search box
                  onClick={() => choose(o)}
                  className={cn(
                    'flex shrink-0 cursor-pointer items-center data-active:bg-(--lg-row-hover) aria-disabled:cursor-not-allowed aria-disabled:opacity-40 aria-selected:font-medium [&_svg]:shrink-0',
                    S.option,
                    classNames.option,
                    o.className,
                  )}
                  style={{ color: o.color, ...o.style }}
                >
                  {renderOption ? (
                    renderOption(o, { selected: on, active: i === active })
                  ) : (
                    <>
                      {multiple && (
                        <span
                          className={cn(
                            'grid size-[1.1em] shrink-0 place-items-center rounded-[0.3em] text-[0.9em] ring-1 ring-(--lg-divider) ring-inset',
                            on && 'bg-(--lg-accent) text-(--lg-on-accent) ring-0',
                            classNames.check,
                          )}
                        >
                          {on && CHECK}
                        </span>
                      )}
                      {o.icon != null && <span className={cn('flex shrink-0 opacity-85 [&_svg]:size-[1.15em]', classNames.optionIcon)}>{o.icon}</span>}
                      <span className="flex min-w-0 flex-1 flex-col">
                        <span className={cn('truncate', classNames.optionLabel)}>{o.label ?? textOf(o)}</span>
                        {o.description != null && <span className={cn('text-[0.86em] font-normal text-(--lg-muted)', classNames.optionDescription)}>{o.description}</span>}
                      </span>
                      {!multiple && <span className={cn('flex shrink-0 text-(--lg-accent)', !on && 'invisible', classNames.check)}>{CHECK}</span>}
                    </>
                  )}
                </li>,
              ];
            })}
          </ul>
        </GlassSurface>
      </div>
    </Field>
  );
});
