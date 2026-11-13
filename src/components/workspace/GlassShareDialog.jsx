import { forwardRef } from 'react';
import { splitGlassProps } from '../../context.js';
import { useControllable } from '../../hooks/useControllable.js';
import { cn } from '../../utils';
import { GlassButton } from '../actions/GlassButton';
import { GlassCopyField } from '../inputs/GlassCopyField';
import { GlassRadioGroup } from '../inputs/GlassRadioGroup';
import { GlassModal } from '../overlays/GlassModal';

export const SHARE_LABELS = {
  title: 'Share chat',
  access: 'Who can see it',
  link: 'Link',
  createLink: 'Create link',
  creating: 'Creating link…',
  done: 'Done',
};

export const DEFAULT_ACCESS = [
  { value: 'private', label: 'Private', description: 'Only you can see this chat' },
  { value: 'link', label: 'Anyone with the link', description: 'People with the link can view it, but not reply' },
];

const LINK_ICON = (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
    <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
  </svg>
);

/**
 * The share window for a chat, project or document: who can see it
 * (Private / Anyone with the link, or your own options), and the link with
 * a Copy button once it exists. If there is no link yet, “Create link” calls
 * `onCreateLink` (it can return a Promise; the button shows progress).
 *
 * @param {boolean} [open] / [defaultOpen] / [onOpenChange] controlled or not
 * @param {import('react').ReactElement} [trigger] e.g. <GlassButton>Share</GlassButton>
 * @param {import('react').ReactNode} [title='Share chat'] / [description]
 * @param {string} [url] the share link (shown when access isn't private)
 * @param {string} [access] / [defaultAccess='private'] / [onAccessChange] picked option, controlled or not
 * @param {{ value, label, description? }[]} [accessOptions=DEFAULT_ACCESS] the first one is treated as private (no link)
 * @param {() => void | Promise} [onCreateLink] when access needs a link and there is no `url` yet
 * @param {(url) => void} [onCopy]
 * @param {import('react').ReactNode} [note] small print under the link, e.g. “Messages you send later aren’t shared.”
 * @param {import('react').ReactNode} [children] more content (people list, expiry…)
 * @param {object} [colors] { background, text, muted, accent, field, border }
 * @param {Partial<typeof SHARE_LABELS>} [labels]
 * @param {{ panel?, access?, link?, note?, footer? }} [classNames]
 * ref → the <dialog>. Plus every glass setting (radius defaults to 28).
 */
export const GlassShareDialog = forwardRef(function GlassShareDialog(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const {
    open,
    defaultOpen,
    onOpenChange,
    trigger,
    title,
    description,
    url,
    access,
    defaultAccess,
    onAccessChange,
    accessOptions = DEFAULT_ACCESS,
    onCreateLink,
    onCopy,
    note,
    children,
    labels,
    classNames = {},
    className,
    ...dom
  } = rest;

  const L = { ...SHARE_LABELS, ...labels };
  const [mode, setMode] = useControllable(access, defaultAccess ?? accessOptions[0]?.value, onAccessChange);
  const shared = mode !== accessOptions[0]?.value;

  return (
    <GlassModal
      ref={ref}
      {...glass}
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
      trigger={trigger}
      title={title ?? L.title}
      description={description}
      size="sm"
      width={460}
      className={cn(classNames.panel, className)}
      footer={({ close }) => (
        <GlassButton material="solid" onClick={close} className={classNames.footer}>
          {L.done}
        </GlassButton>
      )}
      {...dom}
    >
      <div className="flex flex-col gap-5">
        <GlassRadioGroup
          material="solid"
          label={L.access}
          appearance="card"
          options={accessOptions}
          value={mode}
          onChange={setMode}
          className={classNames.access}
        />
        {shared &&
          (url ? (
            <div className={cn('flex flex-col gap-2', classNames.link)}>
              <GlassCopyField label={L.link} value={url} leading={LINK_ICON} onCopy={onCopy} />
              {note != null && <p className={cn('m-0 text-[12px] text-(--lg-muted)', classNames.note)}>{note}</p>}
            </div>
          ) : onCreateLink ? (
            <GlassButton material="solid" prominent onClick={() => onCreateLink()} stateContent={{ loading: L.creating }} className="self-start">
              {L.createLink}
            </GlassButton>
          ) : null)}
        {children}
      </div>
    </GlassModal>
  );
});
