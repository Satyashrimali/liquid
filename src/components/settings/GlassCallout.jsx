import { forwardRef } from 'react';
import { colorVars, splitGlassProps } from '../../context.js';
import { toneColor } from '../../lib/tones.js';
import { cn } from '../../utils';
import { SurfaceOrDiv } from '../shared/SurfaceOrDiv';

export const CALLOUT_LABELS = { dismiss: 'Dismiss' };

const svg = (d) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d}
  </svg>
);
const ICONS = {
  info: svg(
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v6M12 7.6v.1" />
    </>,
  ),
  neutral: svg(
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v6M12 7.6v.1" />
    </>,
  ),
  accent: svg(<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />),
  positive: svg(
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12.5 2.8 2.8L16.5 9.5" />
    </>,
  ),
  warning: svg(
    <>
      <path d="M10.3 4.2 2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0z" />
      <path d="M12 9.5v4M12 17v.1" />
    </>,
  ),
  negative: svg(
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5v5.5M12 16.4v.1" />
    </>,
  ),
};
const CLOSE = svg(<path d="M6 6l12 12M18 6 6 18" />);

const SIZES = { sm: 'gap-2.5 px-3 py-2.5 text-[13px]', md: 'gap-3 px-4 py-3 text-[14px]', lg: 'gap-3.5 px-5 py-4 text-[15px]' };

/**
 * A highlighted note inside a page: information, a success, a warning or a
 * problem. Icon, optional title, text, an action and a dismiss button.
 * Set `live` for callouts that appear in response to something (a failed save):
 * screen readers then announce them (role="alert" for negative, "status" otherwise).
 *
 * @param {'info'|'positive'|'warning'|'negative'|'accent'|'neutral'|string} [tone='info'] or any CSS colour
 * @param {import('react').ReactNode} [title]
 * @param {import('react').ReactNode} [children] the text
 * @param {import('react').ReactNode | false} [icon] replace the tone's icon; false hides it
 * @param {import('react').ReactNode} [action] e.g. a button or link, on the right (below on narrow layouts)
 * @param {() => void} [onDismiss] shows a × button
 * @param {boolean} [live=false] announce it to screen readers when it appears
 * @param {'soft'|'outline'|'glass'} [appearance='soft'] soft = tinted fill, outline = tinted border, glass = a glass surface with a tinted edge
 * @param {'sm'|'md'|'lg'} [size='md']
 * @param {object} [colors] { text, muted, accent (overrides the tone colour) }
 * @param {Partial<typeof CALLOUT_LABELS>} [labels]
 * @param {{ root?, icon?, body?, title?, text?, action?, dismiss? }} [classNames]
 * Plus every glass setting (for appearance="glass"; radius defaults to 14).
 */
export const GlassCallout = forwardRef(function GlassCallout(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const { tone = 'info', title, children, icon, action, onDismiss, live = false, appearance = 'soft', size = 'md', labels, classNames = {}, className, style, ...dom } = rest;
  const L = { ...CALLOUT_LABELS, ...labels };
  const color = glass.colors?.accent ?? toneColor(tone, 'info');
  const glassy = appearance === 'glass';

  return (
    <SurfaceOrDiv
      ref={ref}
      surface={glassy}
      {...glass}
      radius={glass.radius ?? 14}
      role={live ? (tone === 'negative' ? 'alert' : 'status') : undefined}
      className={cn('flex items-start text-(--lg-text)', SIZES[size] ?? SIZES.md, !glassy && 'rounded-[14px]', classNames.root, className)}
      style={{
        '--lg-callout': color,
        background: appearance === 'soft' ? 'color-mix(in srgb, var(--lg-callout) 13%, transparent)' : undefined,
        border: appearance === 'outline' ? '1px solid color-mix(in srgb, var(--lg-callout) 55%, transparent)' : undefined,
        boxShadow: glassy ? 'inset 3px 0 0 var(--lg-callout)' : undefined,
        ...colorVars(glass.colors),
        ...style,
      }}
      {...dom}
    >
      {icon !== false && <span className={cn('mt-[0.15em] flex shrink-0 text-(--lg-callout) [&_svg]:size-[1.15em]', classNames.icon)}>{icon ?? ICONS[tone] ?? ICONS.info}</span>}
      <div className={cn('flex min-w-0 flex-1 flex-wrap items-center gap-x-4 gap-y-2', classNames.body)}>
        <div className="min-w-[12rem] flex-1 leading-relaxed">
          {title != null && <div className={cn('font-semibold', classNames.title)}>{title}</div>}
          {children != null && <div className={cn(title != null && 'text-(--lg-muted)', classNames.text)}>{children}</div>}
        </div>
        {action != null && <div className={cn('shrink-0', classNames.action)}>{action}</div>}
      </div>
      {onDismiss && (
        <button
          type="button"
          aria-label={L.dismiss}
          onClick={onDismiss}
          className={cn(
            '-mt-0.5 -mr-1.5 grid size-7 shrink-0 cursor-pointer appearance-none place-items-center rounded-[8px] border-0 bg-transparent p-0 text-(--lg-muted)',
            'transition-colors hover:bg-(--lg-row-hover) hover:text-(--lg-text) focus-visible:outline-2 focus-visible:outline-current [&_svg]:size-[1em]',
            classNames.dismiss,
          )}
        >
          {CLOSE}
        </button>
      )}
    </SurfaceOrDiv>
  );
});
