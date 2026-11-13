import { forwardRef, useId } from 'react';
import { splitGlassProps } from '../../context.js';
import { useControllable } from '../../hooks/useControllable.js';
import { cn } from '../../utils';
import { SurfaceOrDiv } from '../shared/SurfaceOrDiv';

export const THINKING_LABELS = {
  thinking: 'Thinking…',
  thought: (seconds) => (seconds == null ? 'Thought process' : seconds < 60 ? `Thought for ${Math.max(1, Math.round(seconds))}s` : `Thought for ${Math.round(seconds / 60)} min`),
};

const CHEVRON = (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m9 6 6 6-6 6" />
  </svg>
);
const CLOCK = (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);
const SPINNER = (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true" className="lg-spin-slow">
    <path d="M12 3a9 9 0 1 0 9 9" />
  </svg>
);

const SIZES = { sm: 'text-[12.5px]', md: 'text-[13.5px]', lg: 'text-[15px]' };

/**
 * The model's reasoning, folded into one line above the reply: "Thinking…"
 * (shimmering, with the latest step) while it works, "Thought for 12s" when it
 * is done. Press to read the whole thought process.
 *
 * @param {boolean} [active=false] still thinking
 * @param {number} [duration] seconds it took, for the "Thought for …" label
 * @param {import('react').ReactNode} [summary] latest step, shown after the label (e.g. "Comparing the two options")
 * @param {import('react').ReactNode} [label] replace the label entirely
 * @param {import('react').ReactNode} [children] the thought process (a string keeps its line breaks)
 * @param {boolean} [open] / [defaultOpen=false] / [onOpenChange] expanded, controlled or not
 * @param {number|string} [maxHeight=320] the body scrolls after this
 * @param {import('react').ReactNode} [icon] replaces the clock / spinner
 * @param {boolean} [surface=false] put it on its own glass surface
 * @param {'sm'|'md'|'lg'} [size='md']
 * @param {object} [colors] { text, muted, divider }
 * @param {Partial<typeof THINKING_LABELS>} [labels]
 * @param {{ root?, header?, icon?, label?, summary?, chevron?, body? }} [classNames]
 * Plus every glass setting (for `surface`).
 */
export const GlassThinkingBlock = forwardRef(function GlassThinkingBlock(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const {
    active = false,
    duration,
    summary,
    label,
    children,
    open,
    defaultOpen = false,
    onOpenChange,
    maxHeight = 320,
    icon,
    surface = false,
    size = 'md',
    labels,
    classNames = {},
    className,
    style,
    ...dom
  } = rest;

  const L = { ...THINKING_LABELS, ...labels };
  const id = useId();
  const [expanded, setExpanded] = useControllable(open, defaultOpen, onOpenChange);
  const hasBody = children != null && children !== '';
  const text = label ?? (active ? L.thinking : L.thought(duration));

  return (
    <SurfaceOrDiv
      ref={ref}
      surface={surface}
      {...glass}
      radius={glass.radius ?? 16}
      className={cn('flex min-w-0 flex-col text-(--lg-text)', surface && 'px-3 py-2', SIZES[size], classNames.root, className)}
      style={style}
      {...dom}
    >
      <button
        type="button"
        aria-expanded={hasBody ? expanded : undefined}
        aria-controls={hasBody ? `${id}-body` : undefined}
        disabled={!hasBody}
        onClick={() => setExpanded((v) => !v)}
        className={cn(
          'group/think -mx-1.5 flex max-w-full min-w-0 cursor-pointer appearance-none items-center gap-2 self-start rounded-[8px] border-0 bg-transparent px-1.5 py-1 text-left font-[inherit] text-(--lg-muted)',
          'transition-colors hover:text-(--lg-text) focus-visible:outline-2 focus-visible:outline-current disabled:cursor-default',
          classNames.header,
        )}
      >
        <span className={cn('flex shrink-0 [&_svg]:size-[1.15em]', classNames.icon)}>{icon ?? (active ? SPINNER : CLOCK)}</span>
        <span className={cn('shrink-0 font-medium', active && 'lg-shimmer', classNames.label)}>{text}</span>
        {summary != null && (
          <span className={cn('min-w-0 truncate opacity-80', classNames.summary)}>
            <span aria-hidden="true">· </span>
            {summary}
          </span>
        )}
        {hasBody && <span className={cn('flex shrink-0 transition-transform duration-200 [&_svg]:size-[1em]', expanded && 'rotate-90', classNames.chevron)}>{CHEVRON}</span>}
      </button>
      {hasBody && expanded && (
        <div
          id={`${id}-body`}
          className={cn('mt-1.5 ml-[0.55em] overflow-y-auto border-l-2 border-(--lg-divider) py-0.5 pl-4 leading-relaxed text-(--lg-muted)', typeof children === 'string' && 'whitespace-pre-wrap', classNames.body)}
          style={{ maxHeight }}
        >
          {children}
        </div>
      )}
    </SurfaceOrDiv>
  );
});
