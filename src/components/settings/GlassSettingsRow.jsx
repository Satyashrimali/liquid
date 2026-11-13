import { cloneElement, forwardRef, isValidElement, useId } from 'react';
import { colorVars, splitGlassProps } from '../../context.js';
import { toneColor } from '../../lib/tones.js';
import { cn } from '../../utils';

const CHEVRON = (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m9 6 6 6-6 6" />
  </svg>
);

const SIZES = {
  sm: { row: 'gap-3 py-2.5', label: 'text-[13px]', desc: 'text-[12px]' },
  md: { row: 'gap-4 py-3.5', label: 'text-[14px]', desc: 'text-[13px]' },
  lg: { row: 'gap-5 py-4', label: 'text-[15px]', desc: 'text-[14px]' },
};

/**
 * One setting: a label and a description on the left, its control on the
 * right (a switch, select, button…), or under them with `stacked`. The label
 * and description are wired to the control for screen readers. Without a
 * control, give it `onClick` or `href` to make the whole row a "›" link to a
 * sub-page.
 *
 * @param {import('react').ReactNode} label
 * @param {import('react').ReactNode} [description]
 * @param {import('react').ReactElement} [control] e.g. <GlassSwitch />, <GlassSelect />, <GlassButton>Manage</GlassButton>
 * @param {boolean} [stacked=false] control under the text, full width (for text fields, cards)
 * @param {import('react').ReactNode} [icon] before the label
 * @param {import('react').ReactNode} [value] muted text before the chevron of a link row (e.g. "English")
 * @param {(e) => void} [onClick] / [href] turn the row into a link to a sub-page
 * @param {import('react').ElementType} [linkAs] component for href rows, e.g. a router Link (gets `to`)
 * @param {'negative'|string} [tone] colour the label, e.g. 'negative' for “Delete account”
 * @param {boolean} [disabled]
 * @param {'sm'|'md'|'lg'} [size='md']
 * @param {object} [colors] { text, muted, hover }
 * @param {{ root?, icon?, text?, label?, description?, control?, chevron? }} [classNames]
 */
export const GlassSettingsRow = forwardRef(function GlassSettingsRow(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const {
    label,
    description,
    control,
    stacked = false,
    icon,
    value,
    onClick,
    href,
    linkAs,
    tone,
    disabled = false,
    size = 'md',
    classNames = {},
    className,
    style,
    ...dom
  } = rest;

  const id = useId();
  const S = SIZES[size] ?? SIZES.md;
  const labelId = `${id}-label`;
  const descId = description != null ? `${id}-desc` : undefined;
  const link = control == null && (onClick || href);
  const Tag = link ? (href ? (linkAs ?? 'a') : 'button') : 'div';

  // Name and describe the control by this row's text, unless it already has a name.
  const wired =
    isValidElement(control) && !control.props['aria-label'] && !control.props['aria-labelledby']
      ? cloneElement(control, { 'aria-labelledby': labelId, 'aria-describedby': descId, disabled: control.props.disabled ?? (disabled || undefined) })
      : control;

  return (
    <Tag
      ref={ref}
      href={Tag === 'a' ? href : undefined}
      to={Tag !== 'a' && Tag !== 'button' && Tag !== 'div' ? href : undefined}
      type={Tag === 'button' ? 'button' : undefined}
      onClick={link ? onClick : undefined}
      disabled={Tag === 'button' ? disabled : undefined}
      aria-disabled={disabled || undefined}
      className={cn(
        'flex w-full min-w-0 text-left text-(--lg-text) no-underline',
        stacked ? 'flex-col items-stretch' : 'items-center',
        S.row,
        link &&
          '-mx-3 w-[calc(100%+1.5rem)] cursor-pointer appearance-none rounded-[12px] border-0 bg-transparent px-3 font-[inherit] transition-colors hover:bg-(--lg-row-hover) focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-current',
        disabled && 'pointer-events-none opacity-45',
        classNames.root,
        className,
      )}
      style={{ ...colorVars(glass.colors), ...style }}
      {...dom}
    >
      {icon != null && !stacked && <span className={cn('flex shrink-0 text-(--lg-muted) [&_svg]:size-[1.15em]', classNames.icon)}>{icon}</span>}
      <span className={cn('flex min-w-0 flex-1 flex-col gap-0.5', classNames.text)}>
        <span id={labelId} className={cn('font-medium', S.label, classNames.label)} style={tone ? { color: toneColor(tone) } : undefined}>
          {label}
        </span>
        {description != null && (
          <span id={descId} className={cn('leading-snug text-(--lg-muted)', S.desc, classNames.description)}>
            {description}
          </span>
        )}
      </span>
      {wired != null && <div className={cn('flex shrink-0 items-center', stacked && 'w-full', classNames.control)}>{wired}</div>}
      {link && (
        <span className={cn('flex shrink-0 items-center gap-2 text-(--lg-muted)', S.desc, classNames.chevron)}>
          {value}
          <span className="flex [&_svg]:size-[1.1em]">{CHEVRON}</span>
        </span>
      )}
    </Tag>
  );
});
