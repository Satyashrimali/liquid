import { forwardRef } from 'react';
import { cn } from '../../utils';
import { GlassSurface } from './GlassSurface';

const PADDING = {
  none: { cls: 'p-0', px: 0, gap: 'gap-0' },
  sm: { cls: 'p-4', px: 16, gap: 'gap-3' },
  md: { cls: 'p-6', px: 24, gap: 'gap-4' },
  lg: { cls: 'p-8', px: 32, gap: 'gap-5' },
  xl: { cls: 'p-10', px: 40, gap: 'gap-6' },
};

const INTERACTIVE =
  'cursor-pointer transition-[scale,translate] duration-500 ease-(--lg-spring) hover:-translate-y-0.5 hover:scale-[1.012] active:scale-[0.985] active:duration-150 motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100 motion-reduce:active:scale-100';

/**
 * Glass card. Use it as a plain padded panel (just children), or fill the
 * slots — media, leading, eyebrow, title, subtitle, badge, actions, footer —
 * and restyle any part with `classNames`. All glass settings are accepted.
 *
 * @param {import('react').ElementType} [as] element or component to render (default 'div', or 'a' when href is set)
 * @param {string} [href]
 * @param {import('react').ReactNode} [eyebrow] small line above the title
 * @param {import('react').ReactNode} [title]
 * @param {import('react').ReactNode} [subtitle]
 * @param {import('react').ReactNode} [leading] icon, avatar or image left of the title
 * @param {import('react').ReactNode} [badge] shown at the top right
 * @param {import('react').ReactNode} [actions] buttons/menus at the top right
 * @param {string | import('react').ReactNode} [media] image URL or any node (video, chart, map…)
 * @param {string} [mediaAlt='']
 * @param {'top'|'bottom'|'left'|'right'} [mediaPosition='top']
 * @param {number|string} [mediaSize] height for top/bottom (default 180), width for left/right (default '40%')
 * @param {boolean} [mediaInset=true] keep media inside the padding (glass rim stays visible); false = edge to edge
 * @param {'cover'|'contain'} [mediaFit='cover']
 * @param {import('react').ReactNode} [footer] pinned to the bottom
 * @param {boolean} [footerDivider=false] hairline above the footer
 * @param {'none'|'sm'|'md'|'lg'|'xl'|number} [padding='md']
 * @param {boolean} [interactive] lifts on hover and presses down; on by default when onClick or href is set
 * @param {boolean} [selected] accent outline
 * @param {boolean} [disabled]
 * @param {{ media?, body?, header?, leading?, heading?, eyebrow?, title?, subtitle?, aside?, content?, footer? }} [classNames]
 */
export const GlassCard = forwardRef(function GlassCard(
  {
    as,
    href,
    eyebrow,
    title,
    subtitle,
    leading,
    badge,
    actions,
    media,
    mediaAlt = '',
    mediaPosition = 'top',
    mediaSize,
    mediaInset = true,
    mediaFit = 'cover',
    footer,
    footerDivider = false,
    padding = 'md',
    interactive,
    selected = false,
    disabled = false,
    classNames = {},
    className,
    style,
    children,
    onClick,
    onKeyDown,
    ...rest
  },
  ref,
) {
  const Component = as ?? (href ? 'a' : 'div');
  const pad = typeof padding === 'number' ? { cls: '', px: padding, gap: '' } : (PADDING[padding] ?? PADDING.md);
  const padStyle = typeof padding === 'number' ? { padding, gap: Math.round(padding * 0.67) } : undefined;
  const isInteractive = !disabled && (interactive ?? Boolean(onClick || href));
  const horizontal = mediaPosition === 'left' || mediaPosition === 'right';
  const reversed = mediaPosition === 'right' || mediaPosition === 'bottom';
  const bleed = media != null && !mediaInset;
  const hasHeader = eyebrow || title || subtitle || leading || badge || actions;

  // A div with onClick behaves like a button for keyboard users.
  const buttonLike = Component === 'div' && onClick && !disabled;
  const a11y = buttonLike
    ? {
        role: 'button',
        tabIndex: 0,
        onKeyDown: (e) => {
          onKeyDown?.(e);
          if (!e.defaultPrevented && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            onClick(e);
          }
        },
      }
    : { onKeyDown };

  const mediaNode =
    media == null ? null : (
      <div
        className={cn('relative shrink-0 overflow-hidden', horizontal ? 'self-stretch' : 'w-full', classNames.media)}
        style={{
          [horizontal ? 'width' : 'height']: mediaSize ?? (horizontal ? '40%' : 180),
          borderRadius: mediaInset ? `max(6px, calc(var(--lg-radius) - ${pad.px}px))` : undefined,
        }}
      >
        {typeof media === 'string' ? (
          <img src={media} alt={mediaAlt} draggable={false} className="absolute inset-0 block size-full" style={{ objectFit: mediaFit }} />
        ) : (
          media
        )}
      </div>
    );

  const body = (
    <div className={cn('flex min-w-0 flex-1 flex-col', pad.gap, bleed && pad.cls, classNames.body)} style={bleed ? padStyle : padStyle && { gap: padStyle.gap }}>
      {hasHeader && (
        <div className={cn('flex items-start gap-3', classNames.header)}>
          {leading && <div className={cn('shrink-0', classNames.leading)}>{leading}</div>}
          {(eyebrow || title || subtitle) && (
            <div className={cn('min-w-0 flex-1', classNames.heading)}>
              {eyebrow && <div className={cn('mb-1 text-[12px] font-semibold tracking-wider text-(--lg-muted) uppercase', classNames.eyebrow)}>{eyebrow}</div>}
              {title && <div className={cn('text-[17px] leading-snug font-semibold', classNames.title)}>{title}</div>}
              {subtitle && <div className={cn('mt-0.5 text-[14px] leading-snug text-(--lg-muted)', classNames.subtitle)}>{subtitle}</div>}
            </div>
          )}
          {(badge || actions) && (
            <div className={cn('ml-auto flex shrink-0 items-center gap-2', classNames.aside)}>
              {badge}
              {actions}
            </div>
          )}
        </div>
      )}
      {children != null && children !== false && <div className={cn('min-w-0', classNames.content)}>{children}</div>}
      {footer && (
        <div
          className={cn('mt-auto flex flex-wrap items-center gap-2', footerDivider && 'border-t border-(--lg-divider) pt-4', classNames.footer)}
        >
          {footer}
        </div>
      )}
    </div>
  );

  return (
    <GlassSurface
      ref={ref}
      as={Component}
      href={href}
      onClick={disabled ? undefined : onClick}
      aria-disabled={disabled || undefined}
      data-selected={selected || undefined}
      data-interactive={isInteractive || undefined}
      {...a11y}
      className={cn(
        'flex',
        horizontal ? (reversed ? 'flex-row-reverse' : 'flex-row') : reversed ? 'flex-col-reverse' : 'flex-col',
        bleed ? 'overflow-hidden p-0' : cn(pad.cls, pad.gap),
        Component === 'a' && 'text-inherit no-underline',
        Component === 'button' && 'appearance-none border-0 text-left font-[inherit]',
        isInteractive && INTERACTIVE,
        'focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-(--lg-text)',
        selected && 'outline-2 outline-offset-2 outline-(--lg-accent)',
        disabled && 'pointer-events-none opacity-50',
        className,
      )}
      style={bleed ? style : { ...padStyle, ...style }}
      {...rest}
    >
      {mediaNode}
      {body}
    </GlassSurface>
  );
});
