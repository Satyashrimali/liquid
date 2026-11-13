import { forwardRef, useId, useRef, useState } from 'react';
import { splitGlassProps } from '../../context.js';
import { acceptsFile, formatBytes } from '../../lib/files.js';
import { cn } from '../../utils';
import { SurfaceOrDiv } from '../shared/SurfaceOrDiv';

export const DROPZONE_LABELS = {
  title: 'Drop files here',
  description: 'or click to browse',
  active: 'Drop to add',
  rejected: (names) => `Not added: ${names}`,
  tooLarge: (max) => `larger than ${max}`,
  wrongType: 'not an allowed type',
};

const UPLOAD = (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 15V4M7.5 8.5 12 4l4.5 4.5" />
    <path d="M5 14v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4" />
  </svg>
);

/**
 * An area to add files: drop them on it, or click (or press Enter / Space)
 * to open the file picker. Checks type and size and says which files were
 * left out. Use it for project knowledge, an upload page, an empty chat.
 *
 * @param {(files: File[]) => void} onFiles accepted files
 * @param {(rejected: { file: File, reason: string }[]) => void} [onReject]
 * @param {string} [accept] e.g. 'image/*,.pdf,.docx'
 * @param {number} [maxSize] bytes per file
 * @param {boolean} [multiple=true]
 * @param {boolean} [disabled]
 * @param {import('react').ReactNode} [icon] / [title] / [description] replace the default content
 * @param {import('react').ReactNode} [children] replace everything inside
 * @param {'dashed'|'surface'} [appearance='dashed'] dashed outline, or on glass with a dashed edge while dragging
 * @param {'sm'|'md'|'lg'} [size='md']
 * @param {object} [colors] { text, muted, accent (dragging), divider }
 * @param {Partial<typeof DROPZONE_LABELS>} [labels]
 * @param {{ root?, icon?, title?, description?, rejected? }} [classNames]
 * Plus every glass setting (for appearance="surface"; radius defaults to 20).
 */
export const GlassDropzone = forwardRef(function GlassDropzone(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const {
    onFiles,
    onReject,
    accept,
    maxSize,
    multiple = true,
    disabled = false,
    icon,
    title,
    description,
    children,
    appearance = 'dashed',
    size = 'md',
    labels,
    classNames = {},
    className,
    style,
    ...dom
  } = rest;

  const L = { ...DROPZONE_LABELS, ...labels };
  const id = useId();
  const input = useRef(null);
  const depth = useRef(0);
  const [over, setOver] = useState(false);
  const [rejected, setRejected] = useState([]);

  const take = (list) => {
    let files = [...(list ?? [])];
    if (!multiple) files = files.slice(0, 1);
    const ok = [];
    const bad = [];
    for (const f of files) {
      if (!acceptsFile(f, accept)) bad.push({ file: f, reason: L.wrongType });
      else if (maxSize != null && f.size > maxSize) bad.push({ file: f, reason: L.tooLarge(formatBytes(maxSize)) });
      else ok.push(f);
    }
    setRejected(bad);
    if (bad.length) onReject?.(bad);
    if (ok.length) onFiles?.(ok);
  };

  const pad = size === 'sm' ? 'px-4 py-5 gap-1.5' : size === 'lg' ? 'px-8 py-12 gap-3' : 'px-6 py-8 gap-2';

  return (
    <SurfaceOrDiv
      ref={ref}
      surface={appearance === 'surface'}
      {...glass}
      radius={glass.radius ?? 20}
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled || undefined}
      aria-describedby={`${id}-desc`}
      data-over={over || undefined}
      onClick={() => !disabled && input.current?.click()}
      onKeyDown={(e) => {
        if (disabled || (e.key !== 'Enter' && e.key !== ' ')) return;
        e.preventDefault();
        input.current?.click();
      }}
      onDragEnter={(e) => {
        if (disabled || ![...e.dataTransfer.types].includes('Files')) return;
        e.preventDefault();
        depth.current++;
        setOver(true);
      }}
      onDragOver={(e) => {
        if (!disabled && [...e.dataTransfer.types].includes('Files')) e.preventDefault();
      }}
      onDragLeave={() => {
        depth.current = Math.max(0, depth.current - 1);
        if (!depth.current) setOver(false);
      }}
      onDrop={(e) => {
        e.preventDefault();
        depth.current = 0;
        setOver(false);
        if (!disabled) take(e.dataTransfer.files);
      }}
      className={cn(
        'flex w-full cursor-pointer flex-col items-center justify-center text-center text-(--lg-text) transition-[background-color,border-color] duration-150 outline-none',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--lg-accent)',
        appearance === 'dashed' && 'rounded-[20px] border-[1.5px] border-dashed border-(--lg-divider) hover:bg-(--lg-row-hover)',
        over && 'border-(--lg-accent)! bg-[color-mix(in_srgb,var(--lg-accent)_12%,transparent)]! shadow-[inset_0_0_0_1.5px_var(--lg-accent)]',
        disabled && 'pointer-events-none opacity-45',
        pad,
        classNames.root,
        className,
      )}
      style={style}
      {...dom}
    >
      {children ?? (
        <>
          <span className={cn('grid size-11 place-items-center rounded-full bg-(--lg-field) text-[20px] text-(--lg-muted) [&_svg]:size-[1em]', over && 'text-(--lg-accent)', classNames.icon)}>{icon ?? UPLOAD}</span>
          <span className={cn('text-[14px] font-medium', classNames.title)}>{over ? L.active : (title ?? L.title)}</span>
          <span id={`${id}-desc`} className={cn('text-[12.5px] text-(--lg-muted)', classNames.description)}>
            {description ?? L.description}
          </span>
        </>
      )}
      {rejected.length > 0 && (
        <span role="status" className={cn('mt-1 text-[12px] text-(--lg-negative)', classNames.rejected)}>
          {L.rejected(rejected.map((r) => `${r.file.name} (${r.reason})`).join(', '))}
        </span>
      )}
      <input
        ref={input}
        type="file"
        hidden
        tabIndex={-1}
        accept={accept}
        multiple={multiple}
        onChange={(e) => {
          take(e.target.files);
          e.target.value = '';
        }}
      />
    </SurfaceOrDiv>
  );
});
