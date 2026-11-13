import { forwardRef, useId } from 'react';
import { splitGlassProps } from '../../context.js';
import { useControllable } from '../../hooks/useControllable.js';
import { cn } from '../../utils';
import { SurfaceOrDiv } from '../shared/SurfaceOrDiv';

const CHEVRON = (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m6 9 6 6 6-6" />
  </svg>
);
const PLUS = (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
    <path d="M12 5v14M5 12h14" />
  </svg>
);

/**
 * Collapsible sections — FAQs, settings groups, filters. Opens with a smooth
 * height animation. One or many open at a time.
 *
 * Item shape: { value, title, subtitle?, content, icon?, disabled?, className?, style? }
 *
 * @param {object[]} items
 * @param {'single'|'multiple'} [type='single']
 * @param {string|string[]|null} [value] / [defaultValue] / [onChange] open item(s): a value for single, an array for multiple
 * @param {boolean} [collapsible=true] single mode: clicking the open item closes it
 * @param {'chevron'|'plus'|'none'} [indicator='chevron'] plus turns into ×
 * @param {'end'|'start'} [indicatorPosition='end']
 * @param {boolean} [dividers=true]
 * @param {'separated'|'joined'} [appearance='joined'] separated = each item on its own glass
 * @param {boolean} [surface=true] glass background (joined)
 * @param {{ item?, trigger?, icon?, title?, subtitle?, indicator?, panel?, content? }} [classNames]
 */
export const GlassAccordion = forwardRef(function GlassAccordion(
  {
    items = [],
    type = 'single',
    value,
    defaultValue,
    onChange,
    collapsible = true,
    indicator = 'chevron',
    indicatorPosition = 'end',
    dividers = true,
    appearance = 'joined',
    surface = true,
    classNames = {},
    className,
    style,
    ...rest
  },
  ref,
) {
  const baseId = useId();
  const multiple = type === 'multiple';
  const [open, setOpen] = useControllable(value, defaultValue ?? (multiple ? [] : null), onChange);
  const isOpen = (v) => (multiple ? (open ?? []).includes(v) : open === v);
  const toggle = (v) =>
    setOpen((prev) => {
      if (multiple) return (prev ?? []).includes(v) ? prev.filter((x) => x !== v) : [...(prev ?? []), v];
      return prev === v ? (collapsible ? null : prev) : v;
    });

  const separated = appearance === 'separated';
  const [glass, dom] = splitGlassProps(rest);

  const renderItem = (item, i) => {
    const expanded = isOpen(item.value);
    const id = `${baseId}-${i}`;
    const mark =
      indicator === 'none' ? null : (
        <span
          className={cn(
            'grid shrink-0 place-items-center text-(--lg-muted) transition-transform duration-300 ease-(--lg-spring) motion-reduce:transition-none',
            expanded && (indicator === 'plus' ? 'rotate-45' : 'rotate-180'),
            classNames.indicator,
          )}
        >
          {indicator === 'plus' ? PLUS : CHEVRON}
        </span>
      );
    const body = (
      <>
        <h3 className="m-0 text-inherit">
          <button
            type="button"
            id={`${id}-trigger`}
            aria-expanded={expanded}
            aria-controls={`${id}-panel`}
            disabled={item.disabled}
            onClick={() => toggle(item.value)}
            className={cn(
              'flex w-full cursor-pointer appearance-none items-center gap-3 border-0 bg-transparent px-5 py-4 text-left font-[inherit] text-inherit',
              'transition-colors hover:bg-(--lg-row-hover) focus-visible:bg-(--lg-row-hover) focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-45',
              classNames.trigger,
            )}
          >
            {indicatorPosition === 'start' && mark}
            {item.icon && <span className={cn('grid shrink-0 place-items-center', classNames.icon)}>{item.icon}</span>}
            <span className="min-w-0 flex-1">
              <span className={cn('block text-[15px] font-semibold', classNames.title)}>{item.title}</span>
              {item.subtitle && <span className={cn('block text-[13px] text-(--lg-muted)', classNames.subtitle)}>{item.subtitle}</span>}
            </span>
            {indicatorPosition === 'end' && mark}
          </button>
        </h3>
        <div
          id={`${id}-panel`}
          role="region"
          aria-labelledby={`${id}-trigger`}
          inert={!expanded || undefined}
          className={cn('grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none', classNames.panel)}
          style={{ gridTemplateRows: expanded ? '1fr' : '0fr', opacity: expanded ? 1 : 0 }}
        >
          <div className="min-h-0 overflow-hidden">
            <div className={cn('px-5 pb-4 text-[14px] leading-relaxed text-(--lg-muted)', classNames.content)}>{item.content}</div>
          </div>
        </div>
      </>
    );

    return separated ? (
      <SurfaceOrDiv key={item.value ?? i} surface {...glass} className={cn('overflow-hidden', classNames.item, item.className)} style={item.style} data-open={expanded || undefined}>
        {body}
      </SurfaceOrDiv>
    ) : (
      <div key={item.value ?? i} className={cn(dividers && i > 0 && 'border-t border-(--lg-divider)', classNames.item, item.className)} style={item.style} data-open={expanded || undefined}>
        {body}
      </div>
    );
  };

  if (separated) {
    return (
      <div ref={ref} className={cn('flex flex-col gap-3', className)} style={style} {...dom}>
        {items.map(renderItem)}
      </div>
    );
  }

  return (
    <SurfaceOrDiv ref={ref} surface={surface} {...glass} className={cn('overflow-hidden', className)} style={style} {...dom}>
      {items.map(renderItem)}
    </SurfaceOrDiv>
  );
});
