import { forwardRef, useId, useRef, useState } from 'react';
import { splitGlassProps } from '../../context.js';
import { useAutoGrow } from '../../hooks/useAutoGrow.js';
import { useControllable } from '../../hooks/useControllable.js';
import { cn } from '../../utils';
import { GlassMenu } from '../overlays/GlassMenu';
import { GlassSurface } from '../surfaces/GlassSurface';

export const COMPOSER_LABELS = {
  placeholder: 'How can I help you today?',
  input: 'Message',
  send: 'Send message',
  stop: 'Stop response',
  add: 'Add files and more',
  drop: 'Drop files here to add them',
};

const PLUS = (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M12 5v14M5 12h14" />
  </svg>
);
const ARROW_UP = (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 19V5M6 11l6-6 6 6" />
  </svg>
);
const STOP = (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true">
    <rect x="6.5" y="6.5" width="11" height="11" rx="2.5" />
  </svg>
);

const SIZES = {
  md: { text: 'text-[15px] leading-[1.5]', pad: 'p-3', input: 'px-2 pt-1.5 pb-1', button: 'size-8 text-[16px]' },
  lg: { text: 'text-[16px] leading-[1.55]', pad: 'p-3.5', input: 'px-2.5 pt-2 pb-1.5', button: 'size-9 text-[18px]' },
};

const ICON_BUTTON =
  'grid shrink-0 cursor-pointer appearance-none place-items-center rounded-full border border-(--lg-divider) bg-transparent p-0 text-inherit transition-colors duration-150 ' +
  'hover:bg-(--lg-row-hover) aria-expanded:bg-(--lg-row-hover) focus-visible:outline-2 focus-visible:outline-current disabled:pointer-events-none disabled:opacity-40 [&_svg]:size-[1em]';

/**
 * The message box of an AI chat. It grows with the text, Enter sends and
 * Shift+Enter adds a line (IME-safe), the send button turns into stop while a
 * reply is streaming, and files can be added from a + menu, the file picker,
 * by dropping them on the box or pasting them. Slots for attachment chips,
 * the model picker, a mic button, and a line under the box.
 *
 * @param {string} [value] / [defaultValue=''] / [onChange] the text, controlled or not
 * @param {(text: string, event) => void} [onSubmit] Enter or the send button; the box clears afterwards when uncontrolled
 * @param {boolean} [streaming=false] a reply is coming: the send button becomes stop
 * @param {() => void} [onStop]
 * @param {(files: File[]) => void} [onFiles] files picked, dropped or pasted; turns those on
 * @param {string} [accept] file types for the picker, e.g. 'image/*,.pdf'
 * @param {object[]} [addMenu] GlassMenu items for the + button (use `{ label, onSelect }`, submenus allowed).
 *   Without it, + opens the file picker when onFiles is set.
 * @param {import('react').ReactNode} [leading] more controls after the + (e.g. a tools toggle)
 * @param {import('react').ReactNode} [trailing] controls before send (e.g. GlassModelPicker, a mic button)
 * @param {import('react').ReactNode} [attachments] chips above the text (files being sent)
 * @param {import('react').ReactNode} [footer] line under the box, e.g. a disclaimer
 * @param {boolean} [canSubmit] override when send is enabled (default: there is text, or there are attachments)
 * @param {string} [placeholder]
 * @param {boolean} [disabled]
 * @param {boolean} [autoFocus]
 * @param {number} [minRows=1] / [maxRows=10]
 * @param {boolean} [submitOnEnter=true] false: Enter adds a line, Cmd/Ctrl+Enter sends
 * @param {'md'|'lg'} [size='md']
 * @param {object} [colors] { background, text, muted, accent (send button), onAccent, divider }
 * @param {Partial<typeof COMPOSER_LABELS>} [labels]
 * @param {{ root?, box?, attachments?, input?, toolbar?, add?, send?, footer?, drop? }} [classNames]
 * ref → the <textarea>. Plus every glass setting (radius defaults to 24).
 */
export const GlassChatComposer = forwardRef(function GlassChatComposer(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const {
    value,
    defaultValue = '',
    onChange,
    onSubmit,
    streaming = false,
    onStop,
    onFiles,
    accept,
    addMenu,
    leading,
    trailing,
    attachments,
    footer,
    canSubmit,
    placeholder,
    disabled = false,
    autoFocus,
    minRows = 1,
    maxRows = 10,
    submitOnEnter = true,
    size = 'md',
    labels,
    classNames = {},
    className,
    style,
    ...dom
  } = rest;

  const L = { ...COMPOSER_LABELS, ...labels };
  const S = SIZES[size] ?? SIZES.md;
  const id = useId();
  const [text, setText] = useControllable(value, defaultValue, onChange);
  const [dragging, setDragging] = useState(false);
  const input = useRef(null);
  const filePicker = useRef(null);
  const dragDepth = useRef(0);
  useAutoGrow(input, text, { minRows, maxRows });

  const setRef = (el) => {
    input.current = el;
    if (typeof ref === 'function') ref(el);
    else if (ref) ref.current = el;
  };

  const hasAttachments = attachments != null && attachments !== false && !(Array.isArray(attachments) && attachments.length === 0);
  const ready = canSubmit ?? (text.trim().length > 0 || hasAttachments);

  const submit = (e) => {
    if (disabled || streaming || !ready) return;
    onSubmit?.(text, e);
    if (value === undefined) setText('');
    input.current?.focus();
  };

  const onKeyDown = (e) => {
    if (e.key !== 'Enter' || e.nativeEvent.isComposing || e.keyCode === 229) return;
    const mod = e.metaKey || e.ctrlKey;
    if (submitOnEnter ? !e.shiftKey : mod) {
      e.preventDefault();
      submit(e);
    }
  };

  const takeFiles = (list) => {
    const files = [...(list ?? [])];
    if (files.length && onFiles) onFiles(files);
  };

  const dropHandlers = onFiles
    ? {
        onDragEnter: (e) => {
          if (![...e.dataTransfer.types].includes('Files')) return;
          e.preventDefault();
          dragDepth.current++;
          setDragging(true);
        },
        onDragOver: (e) => {
          if ([...e.dataTransfer.types].includes('Files')) e.preventDefault();
        },
        onDragLeave: () => {
          dragDepth.current = Math.max(0, dragDepth.current - 1);
          if (!dragDepth.current) setDragging(false);
        },
        onDrop: (e) => {
          e.preventDefault();
          dragDepth.current = 0;
          setDragging(false);
          takeFiles(e.dataTransfer.files);
        },
      }
    : {};

  const plus = (
    <button
      type="button"
      aria-label={L.add}
      disabled={disabled}
      onClick={addMenu ? undefined : () => filePicker.current?.click()}
      className={cn(ICON_BUTTON, S.button, classNames.add)}
    >
      {PLUS}
    </button>
  );

  return (
    <div className={cn('flex w-full min-w-0 flex-col gap-2 text-(--lg-text)', classNames.root, className)} style={style} {...dom}>
      <GlassSurface
        {...glass}
        radius={glass.radius ?? 24}
        data-dragging={dragging || undefined}
        aria-disabled={disabled || undefined}
        onClick={(e) => {
          // a press on the empty part of the box focuses the text
          if (e.target === e.currentTarget) input.current?.focus();
        }}
        className={cn('relative flex min-w-0 cursor-text flex-col gap-2', S.pad, disabled && 'opacity-60', classNames.box)}
        {...dropHandlers}
      >
        {hasAttachments && <div className={cn('flex flex-wrap gap-2 px-1 pt-1', classNames.attachments)}>{attachments}</div>}

        <textarea
          ref={setRef}
          id={`${id}-input`}
          aria-label={L.input}
          rows={minRows}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={onKeyDown}
          onPaste={
            onFiles
              ? (e) => {
                  const files = [...(e.clipboardData?.files ?? [])];
                  if (files.length) {
                    e.preventDefault();
                    takeFiles(files);
                  }
                }
              : undefined
          }
          placeholder={placeholder ?? L.placeholder}
          disabled={disabled}
          autoFocus={autoFocus}
          className={cn(
            'lg-input block w-full resize-none border-0 bg-transparent font-[inherit] text-inherit outline-none placeholder:text-(--lg-muted) disabled:cursor-not-allowed',
            S.text,
            S.input,
            classNames.input,
          )}
        />

        <div className={cn('flex min-w-0 items-center gap-2', classNames.toolbar)}>
          {addMenu ? <GlassMenu {...glass} items={addMenu} placement="bottom-start" trigger={plus} /> : onFiles ? plus : null}
          {leading}
          <div className="ml-auto flex min-w-0 items-center gap-1.5">
            {trailing}
            {streaming ? (
              <button type="button" aria-label={L.stop} onClick={onStop} className={cn(ICON_BUTTON, S.button, 'border-transparent bg-(--lg-accent) text-(--lg-on-accent) hover:bg-(--lg-accent) hover:brightness-110', classNames.send)}>
                {STOP}
              </button>
            ) : (
              <button
                type="button"
                aria-label={L.send}
                disabled={disabled || !ready}
                onClick={submit}
                className={cn(ICON_BUTTON, S.button, 'border-transparent bg-(--lg-accent) text-(--lg-on-accent) hover:bg-(--lg-accent) hover:brightness-110 disabled:opacity-35', classNames.send)}
              >
                {ARROW_UP}
              </button>
            )}
          </div>
        </div>

        {onFiles && (
          <input
            ref={filePicker}
            type="file"
            multiple
            accept={accept}
            hidden
            tabIndex={-1}
            onChange={(e) => {
              takeFiles(e.target.files);
              e.target.value = '';
            }}
          />
        )}

        {dragging && (
          <div
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute inset-1.5 grid place-items-center rounded-[inherit] border-2 border-dashed border-(--lg-accent) bg-[color-mix(in_srgb,var(--lg-accent)_12%,transparent)] text-[14px] font-medium',
              classNames.drop,
            )}
          >
            {L.drop}
          </div>
        )}
      </GlassSurface>
      {footer != null && <div className={cn('px-2 text-center text-[12px] text-(--lg-muted)', classNames.footer)}>{footer}</div>}
    </div>
  );
});
