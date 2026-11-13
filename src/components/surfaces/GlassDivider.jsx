import { forwardRef } from 'react';
import { colorVars, splitGlassProps } from '../../context.js';
import { cn } from '../../utils';

/**
 * A thin line between things, optionally with a label in it (“OR” between
 * sign-in options, “Today” in a chat list). Horizontal or vertical.
 *
 * @param {import('react').ReactNode} [label] text in the line
 * @param {'start'|'center'|'end'} [labelPosition='center']
 * @param {'horizontal'|'vertical'} [orientation='horizontal']
 * @param {'solid'|'dashed'|'dotted'} [lineStyle='solid']
 * @param {number|string} [spacing] margin around the line (px or CSS length); vertical lines use it left and right
 * @param {boolean} [decorative=false] hide it from screen readers (no separator role)
 * @param {object} [colors] { divider (the line), muted (the label) }
 * @param {{ root?, line?, label? }} [classNames]
 */
export const GlassDivider = forwardRef(function GlassDivider(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const { label, labelPosition = 'center', orientation = 'horizontal', lineStyle = 'solid', spacing, decorative = false, classNames = {}, className, style, ...dom } = rest;
  const vertical = orientation === 'vertical';
  const gap = typeof spacing === 'number' ? `${spacing}px` : spacing;
  const line = cn('border-(--lg-divider)', lineStyle === 'dashed' ? 'border-dashed' : lineStyle === 'dotted' ? 'border-dotted' : 'border-solid', classNames.line);
  const a11y = decorative ? { 'aria-hidden': true } : { role: 'separator', 'aria-orientation': vertical ? 'vertical' : undefined };

  if (vertical)
    return (
      <div
        ref={ref}
        {...a11y}
        className={cn('flex shrink-0 flex-col items-center self-stretch text-(--lg-muted)', classNames.root, className)}
        style={{ marginInline: gap, ...colorVars(glass.colors), ...style }}
        {...dom}
      >
        <span className={cn('min-h-2 flex-1 border-l', line)} />
        {label != null && <span className={cn('py-2 text-[12px] font-medium', classNames.label)}>{label}</span>}
        {label != null && <span className={cn('min-h-2 flex-1 border-l', line)} />}
      </div>
    );

  return (
    <div
      ref={ref}
      {...a11y}
      className={cn('flex w-full items-center gap-3 text-(--lg-muted)', classNames.root, className)}
      style={{ marginBlock: gap, ...colorVars(glass.colors), ...style }}
      {...dom}
    >
      <span className={cn('border-t', line, label != null && labelPosition === 'start' ? 'w-4 flex-none' : 'flex-1')} />
      {label != null && (
        <>
          <span className={cn('shrink-0 text-[12px] font-medium tracking-wide', classNames.label)}>{label}</span>
          <span className={cn('border-t', line, labelPosition === 'end' ? 'w-4 flex-none' : 'flex-1')} />
        </>
      )}
    </div>
  );
});
