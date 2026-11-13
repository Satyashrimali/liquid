import { forwardRef } from 'react';
import { colorVars, splitGlassProps } from '../../context.js';
import { cn } from '../../utils';
import { GlassSurface } from '../surfaces/GlassSurface';

export const TYPING_LABELS = { status: 'Assistant is typing', thinking: 'Thinking…' };

const SPARKLE = (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true">
    <path d="M12 2.5c.4 4.6 2.4 7.6 9.5 9.5-7.1 1.9-9.1 4.9-9.5 9.5-.4-4.6-2.4-7.6-9.5-9.5 7.1-1.9 9.1-4.9 9.5-9.5z" />
  </svg>
);

const SIZES = { sm: 'text-[13px]', md: 'text-[15px]', lg: 'text-[17px]' };

/**
 * Shows that the assistant is working before (or while) a reply arrives.
 * Three looks: bouncing dots, a pulsing mark, or shimmering text such as
 * "Thinking…". Announced politely to screen readers; animation stops with
 * Reduce Motion.
 *
 * @param {'dots'|'pulse'|'shimmer'} [type='dots']
 * @param {import('react').ReactNode} [label] text next to the dots / pulse, or the shimmering text
 * @param {import('react').ReactNode} [icon] the mark for type="pulse" (default: a sparkle)
 * @param {boolean} [bubble=false] put it on a small glass bubble, like a message
 * @param {'sm'|'md'|'lg'} [size='md']
 * @param {object} [colors] { text, muted, accent (the pulse mark) }
 * @param {Partial<typeof TYPING_LABELS>} [labels]
 * Plus every glass setting (for `bubble`).
 */
export const GlassTypingIndicator = forwardRef(function GlassTypingIndicator(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const { type = 'dots', label, icon, bubble = false, size = 'md', labels, className, style, ...dom } = rest;
  const L = { ...TYPING_LABELS, ...labels };

  const content = (
    <>
      {type === 'dots' && (
        <span aria-hidden="true" className="inline-flex items-center gap-[0.28em]">
          {[0, 1, 2].map((i) => (
            <span key={i} className="lg-typing-dot size-[0.42em] rounded-full bg-current" style={{ animationDelay: `${i * 0.16}s` }} />
          ))}
        </span>
      )}
      {type === 'pulse' && (
        <span aria-hidden="true" className="lg-pulse inline-flex text-[1.25em] text-(--lg-accent) [&_svg]:size-[1em]">
          {icon ?? SPARKLE}
        </span>
      )}
      {type === 'shimmer' ? (
        <span className="lg-shimmer font-medium">{label ?? L.thinking}</span>
      ) : (
        label != null && <span className="text-(--lg-muted)">{label}</span>
      )}
    </>
  );

  const common = {
    ref,
    role: 'status',
    'aria-live': 'polite',
    'aria-label': typeof label === 'string' ? label : L.status,
    ...dom,
  };

  if (bubble)
    return (
      <GlassSurface {...glass} {...common} radius={glass.radius ?? 18} className={cn('inline-flex items-center gap-2.5 px-4 py-3 text-(--lg-text)', SIZES[size], className)} style={style}>
        {content}
      </GlassSurface>
    );
  return (
    <span {...common} className={cn('inline-flex items-center gap-2.5 text-(--lg-text)', SIZES[size], className)} style={{ ...colorVars(glass.colors), ...style }}>
      {content}
    </span>
  );
});
