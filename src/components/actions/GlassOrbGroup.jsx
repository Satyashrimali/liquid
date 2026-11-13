import { forwardRef } from 'react';
import { colorVars, splitGlassProps } from '../../context.js';
import { useControllable } from '../../hooks/useControllable.js';
import { cn } from '../../utils';
import { GlassIconOrb } from './GlassIconOrb';

/**
 * A row (or column) of icon orbs — floating tool palettes, quick actions,
 * share sheets. Optionally works as a toggle group: pass `selectable` and the
 * picked orb is tinted.
 *
 * @param {{ value?, icon, label?, onClick?, disabled?, href?, 'aria-label'? }[]} items
 * @param {'xs'|'sm'|'md'|'lg'|'xl'|number} [size='md'] for every orb
 * @param {'below'|'right'|'hidden'} [labelPosition='below']
 * @param {'horizontal'|'vertical'} [orientation='horizontal']
 * @param {number|string} [gap] space between orbs (default scales with size)
 * @param {'none'|'single'|'multiple'} [selectable='none'] toggle behaviour
 * @param {string | string[]} [value] / [defaultValue] / [onChange] selection (string for single, array for multiple)
 * @param {(item, event) => void} [onItemClick]
 * @param {{ orb?, icon?, label? }} [orbClassNames] classes for every orb
 * Glass settings apply to every orb.
 */
export const GlassOrbGroup = forwardRef(function GlassOrbGroup(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const {
    items = [],
    size = 'md',
    labelPosition = 'below',
    orientation = 'horizontal',
    gap,
    selectable = 'none',
    value,
    defaultValue,
    onChange,
    onItemClick,
    orbClassNames,
    className,
    style,
    children,
    ...dom
  } = rest;

  const multiple = selectable === 'multiple';
  const [selected, setSelected] = useControllable(value, defaultValue ?? (multiple ? [] : null), onChange);
  const isOn = (v) => (multiple ? (selected ?? []).includes(v) : selected === v);

  const toggle = (v) =>
    setSelected((prev) => (multiple ? ((prev ?? []).includes(v) ? prev.filter((x) => x !== v) : [...(prev ?? []), v]) : prev === v ? null : v));

  return (
    <div
      ref={ref}
      role={selectable !== 'none' ? 'group' : undefined}
      className={cn('flex', orientation === 'vertical' ? 'flex-col items-center' : 'flex-row flex-wrap items-start justify-center', className)}
      style={{ ...colorVars(glass.colors), gap: gap ?? (labelPosition === 'below' ? '1.25rem' : '0.75rem'), ...style }}
      {...dom}
    >
      {items.map((item, i) => {
        const key = item.value ?? i;
        return (
          <GlassIconOrb
            key={key}
            {...glass}
            size={size}
            labelPosition={labelPosition}
            icon={item.icon}
            label={item.label}
            href={item.href}
            disabled={item.disabled}
            aria-label={item['aria-label']}
            className={item.className}
            style={item.style}
            prominent={item.prominent}
            tint={item.tint ?? glass.tint}
            active={selectable !== 'none' ? isOn(key) : undefined}
            classNames={orbClassNames}
            onClick={(e) => {
              if (selectable !== 'none') toggle(key);
              item.onClick?.(e);
              onItemClick?.(item, e);
            }}
          />
        );
      })}
      {children}
    </div>
  );
});
