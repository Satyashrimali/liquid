import { forwardRef, useEffect, useState } from 'react';
import { splitGlassProps } from '../../context.js';
import { fileExtension, fileKind, formatBytes } from '../../lib/files.js';
import { cn } from '../../utils';
import { SurfaceOrDiv } from '../shared/SurfaceOrDiv';

export const FILE_CARD_LABELS = { remove: (name) => `Remove ${name}`, uploading: 'Uploading', failed: 'Upload failed', retry: 'Retry' };

const svg = (d) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d}
  </svg>
);
const PAGE = <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z M14 3v5h5" />;
const ICONS = {
  file: svg(PAGE),
  doc: svg(
    <>
      {PAGE}
      <path d="M9 13h6M9 17h6" />
    </>,
  ),
  pdf: svg(
    <>
      {PAGE}
      <path d="M9 15h1.5a1.5 1.5 0 0 0 0-3H9v5" />
    </>,
  ),
  code: svg(
    <>
      {PAGE}
      <path d="m10 13-2 2 2 2M14 13l2 2-2 2" />
    </>,
  ),
  sheet: svg(
    <>
      {PAGE}
      <path d="M8 12h8M8 15.5h8M12 12v7" />
    </>,
  ),
  slides: svg(
    <>
      <rect x="3" y="5" width="18" height="12" rx="2" />
      <path d="M12 17v3M8 20h8" />
    </>,
  ),
  image: svg(
    <>
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <circle cx="9" cy="10" r="2" />
      <path d="m21 16-5-5-9 9" />
    </>,
  ),
  archive: svg(
    <>
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <path d="M12 3v2M12 7v2M12 11v2" />
    </>,
  ),
  audio: svg(
    <>
      <path d="M9 18V5l11-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="17" cy="16" r="3" />
    </>,
  ),
  video: svg(
    <>
      <rect x="2.5" y="6" width="13" height="12" rx="2.5" />
      <path d="m15.5 10.5 6-3.5v10l-6-3.5" />
    </>,
  ),
};
const CLOSE = svg(<path d="M6 6l12 12M18 6 6 18" />);
const ALERT = svg(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7.5v5.5M12 16.4v.1" />
  </>,
);

const KIND_COLOR = { pdf: '#e5534b', code: '#6e7bf2', sheet: '#2da44e', slides: '#e3891b', image: '#a371f7', doc: '#4f8ff7', archive: '#8b949e', audio: '#db61a2', video: '#db61a2', file: '#8b949e' };

/**
 * A file: in a message box before sending, in a message, or in a project's
 * knowledge. An icon by type (or a thumbnail for images), the name, size or
 * another line, upload progress, an error with retry, and a remove button.
 * `chip` is a compact row; `tile` is a square card with a large preview.
 *
 * @param {string} name
 * @param {File|Blob} [file] a File: name, size, type and an image thumbnail come from it
 * @param {number} [size] bytes (shown as 2.4 MB)
 * @param {string} [type] MIME type, used to pick the icon
 * @param {string} [src] thumbnail URL for images
 * @param {import('react').ReactNode} [meta] replaces the size line, e.g. “Added 2 min ago”
 * @param {number} [progress] 0–100 while uploading
 * @param {boolean|import('react').ReactNode} [error] upload failed (a node replaces the message)
 * @param {() => void} [onRetry] with `error`: shows a Retry button
 * @param {() => void} [onRemove] shows ×
 * @param {(e) => void} [onClick] / [href] open the file
 * @param {'chip'|'tile'} [appearance='chip']
 * @param {object} [colors] { background, text, muted, accent (progress) }
 * @param {Partial<typeof FILE_CARD_LABELS>} [labels]
 * @param {{ root?, icon?, thumb?, name?, meta?, remove?, progress? }} [classNames]
 * Plus every glass setting (radius defaults to 14).
 */
export const GlassFileCard = forwardRef(function GlassFileCard(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const {
    name: nameProp,
    file,
    size: bytesProp,
    type: typeProp,
    src: srcProp,
    meta,
    progress,
    error,
    onRetry,
    onRemove,
    onClick,
    href,
    appearance = 'chip',
    labels,
    classNames = {},
    className,
    style,
    ...dom
  } = rest;

  const L = { ...FILE_CARD_LABELS, ...labels };
  const name = nameProp ?? file?.name ?? '';
  const type = typeProp ?? file?.type ?? '';
  const bytes = bytesProp ?? file?.size;
  const kind = fileKind(name, type);
  const ext = fileExtension(name);

  // A thumbnail for image Files, freed again when the file changes.
  const [objectUrl, setObjectUrl] = useState(null);
  useEffect(() => {
    if (srcProp || !file || kind !== 'image' || typeof URL === 'undefined') return undefined;
    const url = URL.createObjectURL(file);
    setObjectUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file, srcProp, kind]);
  const src = srcProp ?? objectUrl;

  const uploading = progress != null && progress < 100 && !error;
  const line = error ? (error === true ? L.failed : error) : uploading ? `${L.uploading} · ${Math.round(progress)}%` : (meta ?? [ext, formatBytes(bytes)].filter(Boolean).join(' · '));
  const Tag = href ? 'a' : onClick ? 'button' : 'div';
  const tile = appearance === 'tile';
  const color = KIND_COLOR[kind];

  const icon = src ? (
    <img src={src} alt="" className={cn('size-full object-cover', classNames.thumb)} />
  ) : (
    <span className="grid size-full place-items-center [&_svg]:size-[55%]" style={{ color, background: `color-mix(in srgb, ${color} 16%, transparent)` }}>
      {ICONS[kind]}
    </span>
  );

  return (
    <SurfaceOrDiv
      ref={ref}
      surface
      {...glass}
      radius={glass.radius ?? 14}
      data-error={error ? '' : undefined}
      className={cn('group/file relative isolate flex max-w-full min-w-0 text-(--lg-text)', tile ? 'w-36 flex-col' : 'w-64 items-center gap-3 p-2 pr-3', classNames.root, className)}
      style={style}
      {...dom}
    >
      <Tag
        href={href}
        type={Tag === 'button' ? 'button' : undefined}
        onClick={onClick}
        target={href ? '_blank' : undefined}
        rel={href ? 'noopener noreferrer' : undefined}
        className={cn(
          'flex min-w-0 flex-1 appearance-none border-0 bg-transparent p-0 text-left font-[inherit] text-inherit no-underline',
          tile ? 'flex-col' : 'items-center gap-3',
          Tag !== 'div' && 'cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current',
        )}
      >
        <span className={cn('relative shrink-0 overflow-hidden', tile ? 'aspect-square w-full rounded-t-[inherit]' : 'size-10 rounded-[10px]', classNames.icon)}>{icon}</span>
        <span className={cn('flex min-w-0 flex-col', tile && 'px-2.5 py-2')}>
          <span className={cn('truncate text-[13px] font-medium', classNames.name)} title={name}>
            {name}
          </span>
          <span className={cn('truncate text-[11.5px]', error ? 'text-(--lg-negative)' : 'text-(--lg-muted)', classNames.meta)} aria-live={uploading || error ? 'polite' : undefined}>
            {error && <span className="mr-1 inline-flex align-[-2px] [&_svg]:size-[1.1em]">{ALERT}</span>}
            {line}
          </span>
        </span>
      </Tag>
      {error && onRetry && (
        <button type="button" onClick={onRetry} className="shrink-0 cursor-pointer appearance-none rounded-[8px] border-0 bg-(--lg-field) px-2 py-1 font-[inherit] text-[12px] font-medium text-inherit hover:bg-(--lg-row-hover)">
          {L.retry}
        </button>
      )}
      {onRemove && (
        <button
          type="button"
          aria-label={L.remove(name)}
          onClick={onRemove}
          className={cn(
            'grid size-6 shrink-0 cursor-pointer appearance-none place-items-center rounded-full border-0 p-0 text-inherit [&_svg]:size-[13px]',
            tile
              ? 'absolute top-1.5 right-1.5 bg-black/55 text-white opacity-0 backdrop-blur group-hover/file:opacity-100 focus-visible:opacity-100 [@media(hover:none)]:opacity-100'
              : 'bg-transparent opacity-60 hover:bg-(--lg-row-hover) hover:opacity-100',
            'focus-visible:outline-2 focus-visible:outline-current',
            classNames.remove,
          )}
        >
          {CLOSE}
        </button>
      )}
      {uploading && (
        <span
          role="progressbar"
          aria-label={`${L.uploading} ${name}`}
          aria-valuenow={Math.round(progress)}
          aria-valuemin={0}
          aria-valuemax={100}
          className={cn('absolute inset-x-2 bottom-1 h-[3px] overflow-hidden rounded-full bg-(--lg-track)', classNames.progress)}
        >
          <span className="block h-full rounded-full bg-(--lg-accent) transition-[width] duration-300" style={{ width: `${Math.max(3, progress)}%` }} />
        </span>
      )}
    </SurfaceOrDiv>
  );
});
