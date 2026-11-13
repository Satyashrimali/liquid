import { forwardRef } from 'react';
import { colorVars, splitGlassProps } from '../../context.js';
import { useControllable } from '../../hooks/useControllable.js';
import { useCopy } from '../../hooks/useCopy.js';
import { cn } from '../../utils';
import { GlassTooltip } from '../overlays/GlassTooltip';

export const MESSAGE_ACTIONS_LABELS = {
  actions: 'Message actions',
  copy: 'Copy',
  copied: 'Copied',
  retry: 'Retry',
  edit: 'Edit',
  good: 'Good response',
  bad: 'Bad response',
  share: 'Share',
};

const svg = (d, w = 2) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d}
  </svg>
);
const ICONS = {
  copy: svg(
    <>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15V5a2 2 0 0 1 2-2h8" />
    </>,
  ),
  check: svg(<path d="m5 12.5 4.5 4.5L19 7.5" />, 2.4),
  retry: svg(
    <>
      <path d="M4 12a8 8 0 1 0 2.4-5.7" />
      <path d="M4 4v4h4" />
    </>,
  ),
  edit: svg(
    <>
      <path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z" />
      <path d="m13.5 6.5 4 4" />
    </>,
  ),
  up: svg(<path d="M7 10v10H4V10zM7 10l4-7a2 2 0 0 1 3 2l-1 5h6a2 2 0 0 1 2 2.3l-1.3 6A2 2 0 0 1 17.7 20H7" />),
  down: svg(<path d="M7 14V4H4v10zM7 14l4 7a2 2 0 0 0 3-2l-1-5h6a2 2 0 0 0 2-2.3l-1.3-6A2 2 0 0 0 17.7 4H7" />),
  share: svg(
    <>
      <path d="M12 15V3M8 7l4-4 4 4" />
      <path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" />
    </>,
  ),
};

const SIZES = { sm: 'size-7 text-[14px]', md: 'size-8 text-[16px]', lg: 'size-9 text-[18px]' };

/**
 * The small buttons under a chat message: copy (with a ✓ for a moment),
 * retry, edit, thumbs up / down and share, plus any of your own. Each has a
 * tooltip and an accessible name. Only the buttons you give a handler for are shown.
 *
 * Extra item shape: { key?, label, icon, onClick, active?, disabled? }
 *
 * @param {string} [copyText] text to copy; shows the copy button
 * @param {(text) => void} [onCopy]
 * @param {() => void} [onRetry] shows retry
 * @param {() => void} [onEdit] shows edit
 * @param {'up'|'down'|null} [feedback] / [defaultFeedback] / [onFeedback] thumbs, controlled or not; onFeedback shows them.
 *   Pressing the picked thumb again clears it (null).
 * @param {() => void} [onShare] shows share
 * @param {object[]} [items] more buttons, after the built-in ones
 * @param {string[]} [order] built-in order, default ['copy', 'retry', 'edit', 'up', 'down', 'share']
 * @param {boolean} [tooltips=true]
 * @param {'top'|'bottom'} [tooltipPlacement='bottom']
 * @param {'sm'|'md'|'lg'} [size='sm']
 * @param {object} [colors] { text, muted, hover, accent (picked thumb) }
 * @param {Partial<typeof MESSAGE_ACTIONS_LABELS>} [labels]
 * @param {{ root?, button? }} [classNames]
 * Plus every glass setting (for the tooltips).
 */
export const GlassMessageActions = forwardRef(function GlassMessageActions(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const {
    copyText,
    onCopy,
    onRetry,
    onEdit,
    feedback,
    defaultFeedback = null,
    onFeedback,
    onShare,
    items = [],
    order = ['copy', 'retry', 'edit', 'up', 'down', 'share'],
    tooltips = true,
    tooltipPlacement = 'bottom',
    size = 'sm',
    labels,
    classNames = {},
    className,
    style,
    ...dom
  } = rest;

  const L = { ...MESSAGE_ACTIONS_LABELS, ...labels };
  const { copied, copy } = useCopy();
  const [thumb, setThumb] = useControllable(feedback, defaultFeedback, onFeedback);
  const showThumbs = onFeedback !== undefined || feedback !== undefined;

  const builtIn = {
    copy: copyText != null && {
      key: 'copy',
      label: copied ? L.copied : L.copy,
      icon: copied ? ICONS.check : ICONS.copy,
      onClick: async () => {
        if (await copy(copyText)) onCopy?.(copyText);
      },
    },
    retry: onRetry && { key: 'retry', label: L.retry, icon: ICONS.retry, onClick: onRetry },
    edit: onEdit && { key: 'edit', label: L.edit, icon: ICONS.edit, onClick: onEdit },
    up: showThumbs && thumb !== 'down' && { key: 'up', label: L.good, icon: ICONS.up, active: thumb === 'up', onClick: () => setThumb(thumb === 'up' ? null : 'up') },
    down: showThumbs && thumb !== 'up' && { key: 'down', label: L.bad, icon: ICONS.down, active: thumb === 'down', onClick: () => setThumb(thumb === 'down' ? null : 'down') },
    share: onShare && { key: 'share', label: L.share, icon: ICONS.share, onClick: onShare },
  };
  const list = [...order.map((k) => builtIn[k]).filter(Boolean), ...items];

  return (
    <div ref={ref} role="toolbar" aria-label={L.actions} className={cn('flex items-center gap-0.5 text-(--lg-muted)', classNames.root, className)} style={{ ...colorVars(glass.colors), ...style }} {...dom}>
      {list.map((it, i) => {
        const button = (
          <button
            key={it.key ?? i}
            type="button"
            aria-label={typeof it.label === 'string' ? it.label : undefined}
            aria-pressed={it.active !== undefined ? it.active : undefined}
            disabled={it.disabled}
            onClick={it.onClick}
            className={cn(
              'grid shrink-0 cursor-pointer appearance-none place-items-center rounded-[8px] border-0 bg-transparent p-0 text-inherit transition-colors duration-150',
              'hover:bg-(--lg-row-hover) hover:text-(--lg-text) focus-visible:outline-2 focus-visible:outline-current disabled:pointer-events-none disabled:opacity-40',
              'aria-pressed:text-(--lg-text) [&_svg]:size-[1em]',
              SIZES[size] ?? SIZES.sm,
              classNames.button,
            )}
          >
            {it.icon}
          </button>
        );
        return tooltips ? (
          <GlassTooltip key={it.key ?? i} {...glass} content={it.label} placement={tooltipPlacement} size="sm" delay={300}>
            {button}
          </GlassTooltip>
        ) : (
          button
        );
      })}
    </div>
  );
});
