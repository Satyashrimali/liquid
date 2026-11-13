import { forwardRef } from 'react';
import { splitGlassProps } from '../../context.js';
import { useControllable } from '../../hooks/useControllable.js';
import { cn } from '../../utils';
import { GlassCodeBlock } from '../chat/GlassCodeBlock';
import { GlassSegmented } from '../inputs/GlassSegmented';
import { GlassMenu } from '../overlays/GlassMenu';
import { SurfaceOrDiv } from '../shared/SurfaceOrDiv';

export const ARTIFACT_LABELS = {
  preview: 'Preview',
  code: 'Code',
  view: 'View',
  previous: 'Previous version',
  next: 'Next version',
  version: (n, total) => `Version ${n} of ${total}`,
  more: 'More actions',
  close: 'Close',
  generating: 'Writing…',
};

const svg = (d, w = 2) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d}
  </svg>
);
const LEFT = svg(<path d="m15 6-6 6 6 6" />);
const RIGHT = svg(<path d="m9 6 6 6-6 6" />);
const CLOSE = svg(<path d="M6 6l12 12M18 6 6 18" />);
const DOTS = (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true">
    <circle cx="5" cy="12" r="1.7" />
    <circle cx="12" cy="12" r="1.7" />
    <circle cx="19" cy="12" r="1.7" />
  </svg>
);
const DOC = svg(
  <>
    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
    <path d="M14 3v5h5M9 13h6M9 17h6" />
  </>,
  1.8,
);

const ICON_BUTTON =
  'grid size-8 shrink-0 cursor-pointer appearance-none place-items-center rounded-[10px] border-0 bg-transparent p-0 text-inherit opacity-75 transition-[opacity,background-color] ' +
  'hover:bg-(--lg-row-hover) hover:opacity-100 aria-expanded:opacity-100 focus-visible:outline-2 focus-visible:outline-current disabled:pointer-events-none disabled:opacity-30 [&_svg]:size-[1.05em]';

/**
 * The frame around something the assistant made (a document, an app, a
 * chart) when it opens beside the chat: an icon and title, a Preview / Code
 * switch, a version stepper (“2 of 3”), your actions (copy, download,
 * publish…) in the header or a “…” menu, and a close button. Pass the
 * rendered thing as `preview` and its source as `code`; the Code view is a
 * GlassCodeBlock. Put it in GlassAppShell's `panel`.
 *
 * @param {import('react').ReactNode} title
 * @param {import('react').ReactNode} [subtitle] e.g. “Document · Updated just now”
 * @param {import('react').ReactNode} [icon]
 * @param {import('react').ReactNode} [preview] the rendered artifact (or `children`)
 * @param {string} [code] its source; shows the Preview / Code switch
 * @param {string} [language] of the code
 * @param {'preview'|'code'} [view] / [defaultView='preview'] / [onViewChange] controlled or not
 * @param {number} [versions] how many versions exist (shows the stepper when > 1)
 * @param {number} [version] / [defaultVersion=versions] / [onVersionChange] 1-based, controlled or not
 * @param {import('react').ReactNode} [actions] buttons in the header (e.g. Copy, Publish)
 * @param {object[]} [menu] GlassMenu items for “…” (Download as…, Copy link…)
 * @param {(item) => void} [onMenuSelect]
 * @param {() => void} [onClose] shows ×
 * @param {boolean} [streaming] still being written: “Writing…” and a caret in the code
 * @param {boolean} [surface=false] its own surface (inside GlassAppShell the panel already has one)
 * @param {object} [colors] { background, text, muted, hover, divider }
 * @param {Partial<typeof ARTIFACT_LABELS>} [labels]
 * @param {{ root?, header?, icon?, title?, subtitle?, toolbar?, body?, code? }} [classNames]
 * Plus every glass setting (for `surface`, the menu and the switch).
 */
export const GlassArtifactPanel = forwardRef(function GlassArtifactPanel(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const {
    title,
    subtitle,
    icon,
    preview,
    children,
    code,
    language,
    view,
    defaultView = 'preview',
    onViewChange,
    versions,
    version,
    defaultVersion,
    onVersionChange,
    actions,
    menu,
    onMenuSelect,
    onClose,
    streaming = false,
    surface = false,
    labels,
    classNames = {},
    className,
    style,
    ...dom
  } = rest;

  const L = { ...ARTIFACT_LABELS, ...labels };
  const [mode, setMode] = useControllable(view, defaultView, onViewChange);
  const [v, setV] = useControllable(version, defaultVersion ?? versions ?? 1, onVersionChange);
  const hasCode = code != null;
  const showing = hasCode && (mode === 'code' || (preview == null && children == null)) ? 'code' : 'preview';

  return (
    <SurfaceOrDiv
      ref={ref}
      surface={surface}
      {...glass}
      radius={glass.radius ?? 20}
      className={cn('flex h-full min-h-0 w-full min-w-0 flex-col text-(--lg-text)', classNames.root, className)}
      style={style}
      {...dom}
    >
      <header className={cn('flex shrink-0 items-center gap-2 border-b border-(--lg-divider) px-3 py-2', classNames.header)}>
        <span className={cn('grid size-8 shrink-0 place-items-center rounded-[9px] bg-(--lg-field) text-(--lg-muted) [&_svg]:size-[1.1em]', classNames.icon)}>{icon ?? DOC}</span>
        <div className="flex min-w-0 flex-1 flex-col leading-tight">
          <h2 className={cn('m-0 truncate text-[14px] font-semibold', classNames.title)}>{title}</h2>
          {(subtitle != null || streaming) && (
            <span className={cn('truncate text-[12px] text-(--lg-muted)', streaming && 'lg-shimmer', classNames.subtitle)}>{streaming ? L.generating : subtitle}</span>
          )}
        </div>

        <div className={cn('flex shrink-0 items-center gap-1', classNames.toolbar)}>
          {versions > 1 && (
            <div className="flex items-center text-[12px] text-(--lg-muted)" role="group" aria-label={L.version(v, versions)}>
              <button type="button" aria-label={L.previous} disabled={v <= 1} onClick={() => setV(v - 1)} className={ICON_BUTTON}>
                {LEFT}
              </button>
              <span aria-hidden="true" className="min-w-[2.6em] text-center tabular-nums">
                {v} / {versions}
              </span>
              <button type="button" aria-label={L.next} disabled={v >= versions} onClick={() => setV(v + 1)} className={ICON_BUTTON}>
                {RIGHT}
              </button>
            </div>
          )}
          {hasCode && (preview != null || children != null) && (
            <GlassSegmented
              aria-label={L.view}
              options={[
                { value: 'preview', label: L.preview },
                { value: 'code', label: L.code },
              ]}
              value={mode}
              onChange={setMode}
              indicator="pill"
              surface={false}
              className="rounded-full bg-(--lg-field) p-0.5 text-[12px] [&_[role=radio]]:px-2.5 [&_[role=radio]]:py-1"
            />
          )}
          {actions}
          {menu?.length ? (
            <GlassMenu
              {...glass}
              size="sm"
              placement="bottom-end"
              items={menu}
              onSelect={onMenuSelect}
              trigger={
                <button type="button" aria-label={L.more} className={ICON_BUTTON}>
                  {DOTS}
                </button>
              }
            />
          ) : null}
          {onClose && (
            <button type="button" aria-label={L.close} onClick={onClose} className={ICON_BUTTON}>
              {CLOSE}
            </button>
          )}
        </div>
      </header>

      <div className={cn('min-h-0 flex-1 overflow-auto', classNames.body)}>
        {showing === 'code' ? (
          <GlassCodeBlock code={code} language={language} surface={false} header={false} streaming={streaming} lineNumbers className={cn('min-h-full rounded-none border-0', classNames.code)} />
        ) : (
          (preview ?? children)
        )}
      </div>
    </SurfaceOrDiv>
  );
});
