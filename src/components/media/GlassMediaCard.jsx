import { forwardRef } from 'react';
import { colorVars, splitGlassProps } from '../../context.js';
import { cn } from '../../utils';
import { GlassSurface } from '../surfaces/GlassSurface';

const OVERLAY_POSITION = {
  top: 'inset-x-0 top-0 justify-center items-start',
  center: 'inset-0 justify-center items-center',
  bottom: 'inset-x-0 bottom-0 justify-center items-end',
  'top-left': 'top-0 left-0 justify-start items-start',
  'top-right': 'top-0 right-0 justify-end items-start',
  'bottom-left': 'bottom-0 left-0 justify-start items-end',
  'bottom-right': 'bottom-0 right-0 justify-end items-end',
};

/**
 * Rounded photo / video card with a caption — for feature shelves, galleries
 * and carousels. Float glass controls over the media with `overlay` (e.g. a
 * GlassOrbGroup), and choose where the caption goes:
 *  - 'below'   plain text under the media
 *  - 'overlay' text on the media over a dark gradient
 *  - 'glass'   text on a glass panel floating inside the media (glass settings apply here)
 *
 * @param {string | import('react').ReactNode} media image URL or any node (video, canvas…)
 * @param {string} [alt='']
 * @param {string|number} [aspectRatio='16 / 10'] CSS aspect-ratio of the media
 * @param {number|string} [radius=28]
 * @param {import('react').ReactNode} [title] bold lead-in
 * @param {import('react').ReactNode} [description] runs on after the title, muted
 * @param {import('react').ReactNode} [footnote] small line under the caption
 * @param {'below'|'overlay'|'glass'|'none'} [captionPosition='below']
 * @param {import('react').ReactNode} [overlay] content floated over the media
 * @param {'top'|'center'|'bottom'|'top-left'|'top-right'|'bottom-left'|'bottom-right'} [overlayPosition='bottom']
 * @param {boolean} [zoomOnHover] gently scale the media on hover (on by default with href/onClick)
 * @param {string} [href] / [as] make the whole card a link or any element
 * @param {{ media?, image?, overlay?, caption?, title?, description?, footnote? }} [classNames]
 */
export const GlassMediaCard = forwardRef(function GlassMediaCard(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const {
    media,
    alt = '',
    aspectRatio = '16 / 10',
    title,
    description,
    footnote,
    captionPosition = 'below',
    overlay,
    overlayPosition = 'bottom',
    zoomOnHover,
    href,
    as,
    onClick,
    classNames = {},
    className,
    style,
    children,
    ...dom
  } = rest;
  const radius = glass.radius ?? 28;
  const radiusCss = typeof radius === 'number' ? `${radius}px` : radius;
  const Component = as ?? (href ? 'a' : 'div');
  const zoom = zoomOnHover ?? Boolean(href || onClick);
  const hasCaption = title || description || footnote || children;

  const captionText = (
    <>
      {(title || description) && (
        <p className="m-0 text-[15px] leading-snug">
          {title && <span className={cn('font-semibold', classNames.title)}>{title}</span>}
          {title && description ? ' ' : null}
          {description && <span className={cn('text-(--lg-muted)', classNames.description)}>{description}</span>}
        </p>
      )}
      {footnote && <p className={cn('m-0 mt-3 text-[13px] text-(--lg-muted)', classNames.footnote)}>{footnote}</p>}
      {children}
    </>
  );

  return (
    <Component
      ref={ref}
      href={href}
      onClick={onClick}
      className={cn('group/media flex min-w-0 flex-col gap-4 text-inherit no-underline', (href || onClick) && 'cursor-pointer', className)}
      style={{ ...colorVars(glass.colors), ...style }}
      {...dom}
    >
      <div
        className={cn('relative isolate w-full overflow-hidden', classNames.media)}
        style={{ aspectRatio, borderRadius: radiusCss }}
      >
        {typeof media === 'string' ? (
          <img
            src={media}
            alt={alt}
            draggable={false}
            className={cn(
              'absolute inset-0 block size-full object-cover transition-[scale] duration-700 ease-out motion-reduce:transition-none',
              zoom && 'group-hover/media:scale-[1.04]',
              classNames.image,
            )}
          />
        ) : (
          media
        )}

        {captionPosition === 'overlay' && hasCaption && (
          <div
            className={cn('absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent p-5 pt-16 text-white [--lg-muted:rgb(255_255_255/0.75)]', classNames.caption)}
          >
            {captionText}
          </div>
        )}

        {captionPosition === 'glass' && hasCaption && (
          <GlassSurface
            {...glass}
            radius={`max(10px, calc(${radiusCss} - 12px))`}
            className={cn('absolute inset-x-3 bottom-3 p-4', classNames.caption)}
          >
            {captionText}
          </GlassSurface>
        )}

        {overlay && <div className={cn('absolute flex p-5', OVERLAY_POSITION[overlayPosition] ?? OVERLAY_POSITION.bottom, classNames.overlay)}>{overlay}</div>}
      </div>

      {captionPosition === 'below' && hasCaption && <div className={cn('max-w-[62ch] px-1', classNames.caption)}>{captionText}</div>}
    </Component>
  );
});
