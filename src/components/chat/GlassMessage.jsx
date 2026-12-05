import { forwardRef, memo } from 'react';
import { colorVars, splitGlassProps } from '../../context.js';
import { cn } from '../../utils';
import { GlassSurface } from '../surfaces/GlassSurface';
import { GlassStreamingText } from './GlassStreamingText';

const SIZES = { sm: 'text-[13px] leading-[1.6]', md: 'text-[15px] leading-[1.65]', lg: 'text-[17px] leading-[1.7]' };

/**
 * One message in a chat. A user message sits on the right in a bubble; an
 * assistant reply sits on the left as plain text, rendered as Markdown and
 * streamed with a caret while `streaming`. Optional avatar, name, time,
 * attachments above, a thinking block before the reply, and an actions row
 * (GlassMessageActions) shown on hover or always.
 *
 * For long conversations we recommend the solid twin `Message`: a page of glass
 * bubbles is costly to render (see the Design guidelines).
 *
 * @param {'user'|'assistant'} [role='assistant'] (`from` is an alias)
 * @param {string} [content] the text; Markdown for the assistant (and for the user with `markdown`)
 * @param {import('react').ReactNode} [children] custom content instead of `content`
 * @param {boolean} [streaming=false] assistant reply still arriving
 * @param {boolean} [smooth=false] steady typing pace while streaming (see GlassStreamingText)
 * @param {boolean} [markdown] render `content` as Markdown (default: assistant yes, user no)
 * @param {import('react').ReactNode} [avatar] e.g. <GlassAvatar … /> or your logo mark
 * @param {import('react').ReactNode} [name] / [time] small line above the message
 * @param {import('react').ReactNode} [attachments] files or images above the text (e.g. FileCards)
 * @param {import('react').ReactNode} [thinking] shown before the reply, e.g. a GlassThinkingBlock
 * @param {import('react').ReactNode} [actions] shown under the message, e.g. a GlassMessageActions
 * @param {'hover'|'always'} [showActions] default: user on hover, assistant always (hidden while streaming)
 * @param {boolean} [bubble] put the text in a bubble (default: user yes, assistant no)
 * @param {number|string} [maxWidth] of the bubble (default 80% for the user, 100% for the assistant)
 * @param {'sm'|'md'|'lg'} [size='md']
 * @param {object} [markdownProps] extra GlassMarkdown props (codeBlock, components…)
 * @param {object} [colors] { background (bubble), text, muted, accent, divider }
 * @param {{ root?, avatar?, meta?, body?, bubble?, content?, actions? }} [classNames]
 * Plus every glass setting (for the bubble; radius defaults to 20).
 *
 * Memoised: while one reply streams in, the other messages in the list are skipped as
 * long as their props stay the same (keep `actions`, `avatar`… stable between renders).
 */
export const GlassMessage = memo(forwardRef(function GlassMessage(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const {
    role: roleProp,
    from,
    content,
    children,
    streaming = false,
    smooth = false,
    markdown,
    avatar,
    name,
    time,
    attachments,
    thinking,
    actions,
    showActions,
    bubble,
    maxWidth,
    size = 'md',
    markdownProps,
    classNames = {},
    className,
    style,
    ...dom
  } = rest;

  const role = roleProp ?? from ?? 'assistant';
  const user = role === 'user';
  const inBubble = bubble ?? user;
  const asMarkdown = markdown ?? !user;
  const actionsMode = showActions ?? (user ? 'hover' : 'always');

  const text =
    children ??
    (asMarkdown ? (
      <GlassStreamingText {...glass} text={content ?? ''} streaming={streaming} smooth={smooth} size={size} markdownProps={markdownProps} />
    ) : (
      <p className="m-0 whitespace-pre-wrap [overflow-wrap:anywhere]">{content}</p>
    ));

  return (
    <div
      ref={ref}
      data-role={role}
      className={cn('group/msg flex w-full min-w-0 gap-3 text-(--lg-text)', user && 'flex-row-reverse', SIZES[size], classNames.root, className)}
      style={{ ...colorVars(glass.colors), ...style }}
      {...dom}
    >
      {avatar != null && <div className={cn('shrink-0 pt-0.5', classNames.avatar)}>{avatar}</div>}
      <div className={cn('flex min-w-0 flex-1 flex-col gap-2', user ? 'items-end' : 'items-start', classNames.body)}>
        {(name != null || time != null) && (
          <div className={cn('flex items-baseline gap-2 text-[0.82em]', classNames.meta)}>
            {name != null && <span className="font-semibold">{name}</span>}
            {time != null && <span className="text-(--lg-muted)">{time}</span>}
          </div>
        )}
        {attachments != null && <div className={cn('flex max-w-full flex-wrap gap-2', user && 'justify-end')}>{attachments}</div>}
        {thinking}
        {inBubble ? (
          <GlassSurface
            {...glass}
            radius={glass.radius ?? 20}
            className={cn('min-w-0 px-4 py-2.5', classNames.bubble)}
            style={{ maxWidth: maxWidth ?? (user ? '80%' : '100%') }}
          >
            <div className={classNames.content}>{text}</div>
          </GlassSurface>
        ) : (
          <div className={cn('w-full min-w-0', classNames.content)} style={{ maxWidth }}>
            {text}
          </div>
        )}
        {actions != null && !streaming && (
          <div
            className={cn(
              'flex min-h-7 items-center transition-opacity duration-150',
              actionsMode === 'hover' && 'opacity-0 group-focus-within/msg:opacity-100 group-hover/msg:opacity-100 [@media(hover:none)]:opacity-100',
              classNames.actions,
            )}
          >
            {actions}
          </div>
        )}
      </div>
    </div>
  );
}));
