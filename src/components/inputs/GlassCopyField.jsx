import { forwardRef, useId } from 'react';
import { colorVars, splitGlassProps } from '../../context.js';
import { useCopy } from '../../hooks/useCopy.js';
import { cn } from '../../utils';

export const COPY_FIELD_LABELS = { copy: 'Copy', copied: 'Copied', copyValue: 'Copy to clipboard' };

const COPY = (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="9" y="9" width="11" height="11" rx="2" />
    <path d="M5 15V5a2 2 0 0 1 2-2h8" />
  </svg>
);
const CHECK = (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

const SIZES = { sm: 'h-9 text-[13px]', md: 'h-11 text-[14px]', lg: 'h-12 text-[15px]' };

/**
 * A read-only value with a Copy button: share links, API keys, invite codes,
 * install commands. The button shows “Copied ✓” for a moment. Pressing the
 * field selects the whole value.
 *
 * @param {string} value
 * @param {import('react').ReactNode} [label] above the field
 * @param {import('react').ReactNode} [description] under it
 * @param {import('react').ReactNode} [leading] icon before the value (e.g. a link icon)
 * @param {boolean} [mono=false] monospace value (keys, commands)
 * @param {boolean} [mask=false] show dots instead of the value (it is still copied)
 * @param {(value) => void} [onCopy]
 * @param {'sm'|'md'|'lg'} [size='md']
 * @param {object} [colors] { text, muted, field, border, accent }
 * @param {Partial<typeof COPY_FIELD_LABELS>} [labels]
 * @param {{ root?, label?, field?, input?, button?, description? }} [classNames]
 */
export const GlassCopyField = forwardRef(function GlassCopyField(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const { value = '', label, description, leading, mono = false, mask = false, onCopy, size = 'md', labels, classNames = {}, className, style, ...dom } = rest;
  const L = { ...COPY_FIELD_LABELS, ...labels };
  const id = useId();
  const { copied, copy } = useCopy();

  return (
    <div ref={ref} className={cn('flex min-w-0 flex-col gap-1.5 text-(--lg-text)', classNames.root, className)} style={{ ...colorVars(glass.colors), ...style }} {...dom}>
      {label != null && (
        <label htmlFor={id} className={cn('text-[13px] font-medium', classNames.label)}>
          {label}
        </label>
      )}
      <div className={cn('flex min-w-0 items-center gap-2 rounded-[12px] border border-(--lg-solid-border) bg-(--lg-field) pr-1.5 pl-3', SIZES[size] ?? SIZES.md, classNames.field)}>
        {leading != null && <span className="flex shrink-0 text-(--lg-muted) [&_svg]:size-[1.1em]">{leading}</span>}
        <input
          id={id}
          readOnly
          value={mask ? '•'.repeat(Math.min(24, value.length)) : value}
          aria-describedby={description != null ? `${id}-desc` : undefined}
          onFocus={(e) => !mask && e.target.select()}
          className={cn('lg-input min-w-0 flex-1 border-0 bg-transparent p-0 font-[inherit] text-inherit outline-none', mono && 'font-mono text-[0.93em]', classNames.input)}
        />
        <button
          type="button"
          aria-label={copied ? L.copied : L.copyValue}
          onClick={async () => {
            if (await copy(value)) onCopy?.(value);
          }}
          className={cn(
            'inline-flex h-[calc(100%-10px)] shrink-0 cursor-pointer appearance-none items-center gap-1.5 rounded-[8px] border-0 bg-(--lg-accent) px-3 font-[inherit] text-[0.9em] font-medium text-(--lg-on-accent)',
            'transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--lg-accent) [&_svg]:size-[1em]',
            classNames.button,
          )}
        >
          {copied ? CHECK : COPY}
          <span aria-live="polite">{copied ? L.copied : L.copy}</span>
        </button>
      </div>
      {description != null && (
        <p id={`${id}-desc`} className={cn('m-0 text-[12px] text-(--lg-muted)', classNames.description)}>
          {description}
        </p>
      )}
    </div>
  );
});
