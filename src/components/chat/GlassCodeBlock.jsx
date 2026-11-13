import { forwardRef, useMemo } from 'react';
import { splitGlassProps } from '../../context.js';
import { useCopy } from '../../hooks/useCopy.js';
import { tokenize } from '../../lib/highlight.js';
import { cn } from '../../utils';
import { SurfaceOrDiv } from '../shared/SurfaceOrDiv';

export const CODE_BLOCK_LABELS = { copy: 'Copy', copied: 'Copied', copyCode: 'Copy code', plain: 'text' };

const COPY_ICON = (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="9" y="9" width="11" height="11" rx="2" />
    <path d="M5 15V5a2 2 0 0 1 2-2h8" />
  </svg>
);
const CHECK_ICON = (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

const SIZES = {
  sm: { pre: 'px-3.5 py-3 text-[12px] leading-[1.6]', head: 'px-3.5 py-1.5 text-[11.5px]' },
  md: { pre: 'px-4 py-3.5 text-[13px] leading-[1.65]', head: 'px-4 py-2 text-[12px]' },
  lg: { pre: 'px-5 py-4 text-[14px] leading-[1.7]', head: 'px-5 py-2.5 text-[13px]' },
};

/**
 * A block of code with a header (language or file name) and a copy button,
 * coloured by a small built-in highlighter (JS/TS, Python, Go, Rust, C-family,
 * Java/Kotlin, shell, JSON, CSS, HTML, SQL, YAML, diff). Pass `highlight` to use
 * Shiki, Prism or anything else instead.
 *
 * @param {string} [code] the code (or pass it as a string child)
 * @param {string} [language] e.g. 'tsx', 'python', 'bash'
 * @param {import('react').ReactNode} [filename] shown instead of the language
 * @param {(code: string, language: string) => import('react').ReactNode} [highlight] your own highlighter
 * @param {boolean} [lineNumbers=false]
 * @param {boolean} [wrap=false] soft-wrap long lines instead of scrolling sideways
 * @param {number|string} [maxHeight] scroll inside after this height
 * @param {boolean} [header=true] the bar with the language and copy button
 * @param {boolean} [copyButton=true]
 * @param {(code: string) => void} [onCopy]
 * @param {import('react').ReactNode} [actions] extra buttons in the header (run, download…)
 * @param {boolean} [streaming] the code is still being written: shows a caret at the end
 * @param {'sm'|'md'|'lg'} [size='md']
 * @param {boolean} [surface=true] its own glass surface; false = just a tinted box (e.g. inside a solid message)
 * @param {object} [colors] { background, text, muted, divider }
 * @param {Partial<typeof CODE_BLOCK_LABELS>} [labels]
 * @param {{ root?, header?, language?, copy?, pre?, code?, gutter? }} [classNames]
 * Plus every glass setting (radius defaults to 14).
 */
export const GlassCodeBlock = forwardRef(function GlassCodeBlock(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const {
    code: codeProp,
    children,
    language = '',
    filename,
    highlight,
    lineNumbers = false,
    wrap = false,
    maxHeight,
    header = true,
    copyButton = true,
    onCopy,
    actions,
    streaming = false,
    size = 'md',
    surface = true,
    labels,
    classNames = {},
    className,
    style,
    ...dom
  } = rest;

  const L = { ...CODE_BLOCK_LABELS, ...labels };
  const S = SIZES[size] ?? SIZES.md;
  const code = (codeProp ?? (typeof children === 'string' ? children : '')).replace(/\n$/, '');
  const { copied, copy } = useCopy();
  const tokens = useMemo(() => (highlight ? null : tokenize(code, language)), [code, language, highlight]);
  const lines = lineNumbers ? code.split('\n').length : 0;

  const body = highlight
    ? highlight(code, language)
    : tokens.map((t, i) =>
        t.type === 'text' ? (
          t.text
        ) : (
          <span key={i} className={`lg-tok-${t.type}`}>
            {t.text}
          </span>
        ),
      );

  return (
    <SurfaceOrDiv
      ref={ref}
      surface={surface}
      {...glass}
      radius={glass.radius ?? 14}
      className={cn(
        'my-0 flex min-w-0 flex-col overflow-hidden text-(--lg-text)',
        !surface && 'rounded-[14px] border border-(--lg-divider) bg-(--lg-code-bg)',
        classNames.root,
        className,
      )}
      style={style}
      {...dom}
    >
      {header && (
        <div className={cn('flex items-center gap-2 border-b border-(--lg-divider) text-(--lg-muted)', S.head, classNames.header)}>
          <span className={cn('min-w-0 flex-1 truncate font-medium', classNames.language)}>{filename ?? (language || L.plain)}</span>
          {actions}
          {copyButton && (
            <button
              type="button"
              aria-label={copied ? L.copied : L.copyCode}
              onClick={async () => {
                if (await copy(code)) onCopy?.(code);
              }}
              className={cn(
                '-mr-1.5 inline-flex cursor-pointer appearance-none items-center gap-1.5 rounded-[8px] border-0 bg-transparent px-1.5 py-1 font-[inherit] text-inherit',
                'transition-colors hover:bg-(--lg-row-hover) hover:text-(--lg-text) focus-visible:outline-2 focus-visible:outline-current [&_svg]:size-[1.15em]',
                classNames.copy,
              )}
            >
              {copied ? CHECK_ICON : COPY_ICON}
              <span aria-live="polite">{copied ? L.copied : L.copy}</span>
            </button>
          )}
        </div>
      )}
      <div className="flex min-h-0 min-w-0 overflow-auto" style={{ maxHeight }}>
        {lineNumbers && (
          <div aria-hidden="true" className={cn('shrink-0 border-r border-(--lg-divider) pr-3 text-right text-(--lg-muted) select-none', S.pre, 'pl-3', classNames.gutter)}>
            {Array.from({ length: lines }, (_, i) => (
              <div key={i} className="font-mono tabular-nums">
                {i + 1}
              </div>
            ))}
          </div>
        )}
        <pre
          tabIndex={0}
          className={cn('m-0 min-w-0 flex-1 bg-transparent font-mono outline-none', wrap && !lineNumbers ? 'break-words whitespace-pre-wrap' : 'whitespace-pre', S.pre, classNames.pre)}
        >
          <code className={cn('font-[inherit]', classNames.code)} data-language={language || undefined}>
            {body}
            {streaming && <span aria-hidden="true" className="lg-caret" />}
          </code>
        </pre>
      </div>
    </SurfaceOrDiv>
  );
});
