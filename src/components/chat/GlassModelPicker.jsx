import { forwardRef, useId, useState } from 'react';
import { splitGlassProps } from '../../context.js';
import { useControllable } from '../../hooks/useControllable.js';
import { cn } from '../../utils';
import { GlassSegmented } from '../inputs/GlassSegmented';
import { GlassSwitch } from '../inputs/GlassSwitch';
import { GlassPopover } from '../overlays/GlassPopover';

export const MODEL_PICKER_LABELS = {
  picker: 'Model',
  models: 'Models',
  more: 'More models',
  effort: 'Effort',
  thinking: 'Extended thinking',
  thinkingDescription: 'Think longer for complex tasks',
};

export const DEFAULT_EFFORTS = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
];

const CHEVRON = (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const CHECK = (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

const OPTION = 'option';

/**
 * Model switcher for an AI chat composer: a compact "Model · Effort ⌄" button
 * that opens a glass panel with the models (name, description, badge, check
 * on the current one), a "More models" fold, an effort control and an
 * extended-thinking switch. Arrow keys move through the models; picking one
 * closes the panel, changing effort or thinking keeps it open.
 *
 * Model shape: { value, label, description?, badge?, disabled?, more?, effort? }
 *   more: true puts it under "More models". effort: false hides the effort control while it is picked.
 *
 * @param {object[]} models
 * @param {string} [value] / [defaultValue] / [onChange] picked model, controlled or not
 * @param {{ value, label }[] | false} [efforts=DEFAULT_EFFORTS] effort levels; false hides the control
 * @param {string} [effort] / [defaultEffort='high'] / [onEffortChange] controlled or not
 * @param {boolean} [thinking] / [defaultThinking] / [onThinkingChange] show the extended-thinking switch when any is set
 * @param {boolean} [showEffortInTrigger=true] show the effort next to the model name on the button
 * @param {import('react').ReactElement} [trigger] replace the default button
 * @param {string} [placement='bottom-end'] where the panel opens; flips up when there's no room below
 * @param {number|string} [width=300] panel width
 * @param {'sm'|'md'} [size='sm'] button and row size
 * @param {boolean} [open] / [defaultOpen] / [onOpenChange] the panel, controlled or not
 * @param {object} [colors] { text, muted, hover, accent, divider }
 * @param {Partial<typeof MODEL_PICKER_LABELS>} [labels]
 * @param {{ trigger?, panel?, option?, optionLabel?, description?, badge?, check?, more?, footer?, effort?, thinking? }} [classNames]
 * Plus every glass setting (applied to the panel).
 */
export const GlassModelPicker = forwardRef(function GlassModelPicker(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const {
    models = [],
    value,
    defaultValue,
    onChange,
    efforts = DEFAULT_EFFORTS,
    effort,
    defaultEffort = 'high',
    onEffortChange,
    thinking,
    defaultThinking,
    onThinkingChange,
    showEffortInTrigger = true,
    trigger,
    placement = 'bottom-end',
    width = 300,
    size = 'sm',
    open,
    defaultOpen = false,
    onOpenChange,
    labels,
    classNames = {},
    className,
    style,
    ...dom
  } = rest;

  const L = { ...MODEL_PICKER_LABELS, ...labels };
  const id = useId();
  const [picked, setPicked] = useControllable(value, defaultValue ?? models.find((m) => !m.disabled)?.value ?? null, onChange);
  const [level, setLevel] = useControllable(effort, defaultEffort, onEffortChange);
  const [think, setThink] = useControllable(thinking, defaultThinking ?? false, onThinkingChange);
  const [isOpen, setOpen] = useControllable(open, defaultOpen, onOpenChange);
  const current = models.find((m) => m.value === picked);
  const main = models.filter((m) => !m.more);
  const more = models.filter((m) => m.more);
  const [showMore, setShowMore] = useState(() => !!current?.more);
  const hasThinking = thinking !== undefined || defaultThinking !== undefined || onThinkingChange !== undefined;
  const effortList = efforts && efforts.length && current?.effort !== false ? efforts : null;
  const effortLabel = effortList?.find((e) => e.value === level)?.label;
  const big = size === 'md';

  const onListKeyDown = (e) => {
    const list = [...e.currentTarget.querySelectorAll(`[role="${OPTION}"]:not([aria-disabled="true"]), [data-more-toggle]`)];
    const i = list.indexOf(document.activeElement);
    const go = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: list.length - 1 }[e.key];
    if (go === undefined || !list.length) return;
    e.preventDefault();
    list[(go + list.length) % list.length].focus();
  };

  const option = (m, close) => {
    const selected = m.value === picked;
    return (
      <button
        key={m.value}
        type="button"
        role={OPTION}
        aria-selected={selected}
        aria-disabled={m.disabled || undefined}
        tabIndex={selected ? 0 : -1}
        onClick={() => {
          if (m.disabled) return;
          setPicked(m.value);
          close();
        }}
        className={cn(
          'flex w-full cursor-pointer appearance-none items-start gap-3 rounded-[10px] border-0 bg-transparent text-left font-[inherit] text-inherit outline-none',
          'transition-colors duration-150 hover:bg-(--lg-row-hover) focus-visible:bg-(--lg-row-hover) aria-disabled:pointer-events-none aria-disabled:opacity-40',
          big ? 'px-3 py-2.5 text-[15px]' : 'px-2.5 py-2 text-[14px]',
          classNames.option,
        )}
      >
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className={cn('flex items-center gap-2 font-medium', classNames.optionLabel)}>
            <span className="truncate">{m.label}</span>
            {m.badge != null && (
              <span className={cn('shrink-0 rounded-full border border-(--lg-divider) px-1.5 py-px text-[10.5px] font-medium text-(--lg-muted)', classNames.badge)}>{m.badge}</span>
            )}
          </span>
          {m.description != null && <span className={cn('text-[0.86em] leading-snug text-(--lg-muted)', classNames.description)}>{m.description}</span>}
        </span>
        <span className={cn('mt-0.5 flex shrink-0 text-(--lg-accent) [&_svg]:size-[1.1em]', !selected && 'invisible', classNames.check)}>{CHECK}</span>
      </button>
    );
  };

  const defaultTrigger = (
    <button
      type="button"
      aria-label={`${L.picker}: ${current?.label ?? ''}${effortLabel ? `, ${effortLabel}` : ''}`}
      className={cn(
        'inline-flex max-w-full cursor-pointer appearance-none items-center gap-1.5 rounded-[10px] border-0 bg-transparent font-[inherit] text-(--lg-text) transition-colors duration-150',
        'hover:bg-(--lg-row-hover) aria-expanded:bg-(--lg-row-hover) focus-visible:outline-2 focus-visible:outline-current',
        big ? 'h-9 px-3 text-[14px]' : 'h-8 px-2.5 text-[13px]',
        classNames.trigger,
      )}
    >
      <span className="truncate font-medium">{current?.label}</span>
      {showEffortInTrigger && effortLabel && <span className="shrink-0 text-(--lg-muted)">{effortLabel}</span>}
      <span className="flex shrink-0 text-(--lg-muted) [&_svg]:size-[1em]">{CHEVRON}</span>
    </button>
  );

  return (
    <GlassPopover
      ref={ref}
      {...glass}
      radius={glass.radius ?? 18}
      trigger={trigger ?? defaultTrigger}
      open={isOpen}
      onOpenChange={setOpen}
      placement={placement}
      width={width}
      className={cn('flex flex-col p-1.5', classNames.panel, className)}
      style={style}
      {...dom}
    >
      {({ close }) => (
        <>
          <div role="listbox" aria-label={L.models} id={`${id}-models`} className="flex flex-col gap-0.5" onKeyDown={onListKeyDown}>
            {main.map((m) => option(m, close))}
            {more.length > 0 && (
              <>
                <button
                  type="button"
                  data-more-toggle=""
                  aria-expanded={showMore}
                  tabIndex={-1}
                  onClick={() => setShowMore((v) => !v)}
                  className={cn(
                    'flex w-full cursor-pointer appearance-none items-center justify-between gap-3 rounded-[10px] border-0 bg-transparent text-left font-[inherit] text-(--lg-muted) outline-none',
                    'transition-colors duration-150 hover:bg-(--lg-row-hover) hover:text-inherit focus-visible:bg-(--lg-row-hover)',
                    big ? 'px-3 py-2.5 text-[14px]' : 'px-2.5 py-2 text-[13px]',
                    classNames.more,
                  )}
                >
                  {L.more}
                  <span className={cn('flex transition-transform duration-200 [&_svg]:size-[1.1em]', showMore && 'rotate-180')}>{CHEVRON}</span>
                </button>
                {showMore && more.map((m) => option(m, close))}
              </>
            )}
          </div>

          {(effortList || hasThinking) && (
            <div className={cn('mt-1.5 flex flex-col gap-3 border-t border-(--lg-divider) px-2.5 pt-3 pb-2', classNames.footer)}>
              {effortList && (
                <div className={cn('flex items-center justify-between gap-3', classNames.effort)}>
                  <span className="text-[13px] font-medium">{L.effort}</span>
                  <GlassSegmented
                    aria-label={L.effort}
                    options={effortList}
                    value={level}
                    onChange={setLevel}
                    indicator="pill"
                    surface={false}
                    className="rounded-full bg-(--lg-field) p-0.5 text-[12px] [&_[role=radio]]:px-2.5 [&_[role=radio]]:py-1"
                  />
                </div>
              )}
              {hasThinking && (
                <label className={cn('flex cursor-pointer items-center justify-between gap-3', classNames.thinking)}>
                  <span className="flex min-w-0 flex-col">
                    <span className="text-[13px] font-medium">{L.thinking}</span>
                    {L.thinkingDescription && <span className="text-[12px] text-(--lg-muted)">{L.thinkingDescription}</span>}
                  </span>
                  <GlassSwitch checked={think} onChange={setThink} aria-label={L.thinking} />
                </label>
              )}
            </div>
          )}
        </>
      )}
    </GlassPopover>
  );
});
