import { forwardRef } from 'react';
import { colorVars, splitGlassProps } from '../../context.js';
import { useSmoothText } from '../../hooks/useSmoothText.js';
import { cn } from '../../utils';
import { GlassMarkdown } from './GlassMarkdown';

const SIZES = { sm: 'text-[13px] leading-[1.6]', md: 'text-[15px] leading-[1.65]', lg: 'text-[17px] leading-[1.7]' };

/**
 * Text that is still being written, as it arrives from a streaming API. Shows a
 * caret while `streaming`, can smooth uneven chunks into a steady typing pace,
 * and renders Markdown by default (a half-written code block already shows as
 * code). Screen readers get the finished text once, not every chunk.
 *
 * @param {string} text everything received so far
 * @param {boolean} [streaming=false] more is coming: caret at the end
 * @param {boolean} [markdown=true] render as Markdown (GlassMarkdown) or plain text
 * @param {boolean} [smooth=false] reveal at a steady pace instead of in network-sized jumps
 * @param {number} [speed=60] characters per second for `smooth`
 * @param {boolean} [caret=true] show the caret while streaming
 * @param {'sm'|'md'|'lg'} [size='md']
 * @param {object} [markdownProps] extra GlassMarkdown props (codeBlock, components…)
 * @param {object} [colors] { text, muted, accent }
 * Plus every glass setting (passed on to code blocks).
 */
export const GlassStreamingText = forwardRef(function GlassStreamingText(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const {
    text = '',
    streaming = false,
    markdown = true,
    smooth = false,
    speed = 60,
    caret = true,
    size = 'md',
    markdownProps,
    className,
    style,
    ...dom
  } = rest;

  const shown = useSmoothText(text, { enabled: smooth, speed, streaming });
  const writing = streaming || shown.length < text.length;
  const showCaret = writing && caret;

  return (
    <div ref={ref} aria-busy={writing || undefined} className={cn('min-w-0', className)} style={{ ...colorVars(glass.colors), ...style }} {...dom}>
      {markdown ? (
        <GlassMarkdown {...glass} size={size} streaming={showCaret} {...markdownProps}>
          {shown}
        </GlassMarkdown>
      ) : (
        <p className={cn('m-0 whitespace-pre-wrap text-(--lg-text) [overflow-wrap:anywhere]', SIZES[size])}>
          {shown}
          {showCaret && <span aria-hidden="true" className="lg-caret" />}
        </p>
      )}
    </div>
  );
});
