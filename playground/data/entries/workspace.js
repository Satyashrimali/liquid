import { ArtifactPanelDemo } from '../../demos/ArtifactPanelDemo';
import { CommandPaletteDemo } from '../../demos/CommandPaletteDemo';
import { CopyFieldDemo } from '../../demos/CopyFieldDemo';
import { DropzoneDemo } from '../../demos/DropzoneDemo';
import { EmptyStateDemo } from '../../demos/EmptyStateDemo';
import { FileCardDemo } from '../../demos/FileCardDemo';
import { ProjectCardDemo } from '../../demos/ProjectCardDemo';
import { ShareDialogDemo } from '../../demos/ShareDialogDemo';
import { imp, jsx } from '../../lib/codegen';
import { GLASS_PROPS, glassControls, glassValues, pickGlass } from '../glass';

/* Workspace: projects, files, sharing, search and artifacts (step 5). */

export const COMMAND_PALETTE_ENTRY = {
  slug: 'glass-command-palette',
  name: 'Glass Command Palette',
  tagline: 'A search window over the page, like “Search chats”: ⌘K / Ctrl+K opens it, results filter as you type in groups, ↑ ↓ move, Enter opens, Escape closes. Control the query to search on your server.',
  Demo: CommandPaletteDemo,
  defaults: glassValues({ groups: true, icons: true, meta: true, actions: true, footer: true, radius: 22 }),
  controls: [
    { key: 'groups', label: 'Group titles', type: 'toggle' },
    { key: 'icons', label: 'Icons', type: 'toggle' },
    { key: 'meta', label: 'Times', type: 'toggle' },
    { key: 'actions', label: 'Actions group', type: 'toggle' },
    { key: 'footer', label: 'Keyboard hints', type: 'toggle' },
    { key: 'radius', label: 'Radius', type: 'range', min: 0, max: 32, step: 1, unit: 'px' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassCommandPalette') +
    jsx(
      'GlassCommandPalette',
      {
        sections: { raw: "[\n    { title: 'Chats', items: chats.map((c) => ({ value: c.id, label: c.title, meta: c.updated })) },\n    { title: 'Actions', items: [{ value: 'new', label: 'New chat', shortcut: 'mod+shift+o' }] },\n  ]" },
        onSelect: { raw: '(item) => open(item.value)' },
        footer: p.footer ? undefined : false,
        radius: p.radius,
        ...pickGlass(p),
      },
      null,
      { radius: 22 },
    ),
  props: [
    ['sections / items', '{ title?, items }[] / item[]', '-', 'Item: { value, label, description?, icon?, meta?, shortcut?, keywords?, href?, onSelect?, disabled? }.'],
    ['onSelect', '(item, event) => void', '-', 'An item was picked; the window closes.'],
    ['open / defaultOpen / onOpenChange', 'boolean', 'false', 'Controlled or not.'],
    ['trigger', 'ReactElement', '-', 'A button that opens it.'],
    ['shortcut', 'string | null', "'mod+k'", 'Global shortcut (⌘ on Mac, Ctrl elsewhere); null for none.'],
    ['query / defaultQuery / onQueryChange', 'string', "''", 'The search text, controlled or not.'],
    ['filter', '(item, query) => boolean | false', 'all words', 'Custom matching; false when your server already filtered.'],
    ['loading / empty', 'boolean / ReactNode', '-', '“Searching…”, and what shows when nothing matches.'],
    ['footer', 'boolean | ReactNode', 'true', 'Keyboard hints row, or your own content.'],
    ['maxHeight', 'number | string', '380', 'Results area height.'],
    ['linkAs', 'ElementType', "'a'", 'For items with href.'],
    ['labels', 'object', '-', 'title, placeholder, empty, loading, results, move, open, close.'],
    ...GLASS_PROPS,
  ],
};

export const ARTIFACT_PANEL_ENTRY = {
  slug: 'glass-artifact-panel',
  name: 'Glass Artifact Panel',
  tagline: 'The frame around something the assistant made (a document, an app, a chart) when it opens beside the chat: title, Preview / Code switch, versions, actions, a “…” menu and close. Put it in Glass App Shell’s panel.',
  stageHeight: 'h-[560px]',
  Demo: ArtifactPanelDemo,
  defaults: glassValues({ subtitle: true, code: true, versions: true, actions: true, streaming: false }),
  controls: [
    { key: 'subtitle', label: 'Subtitle', type: 'toggle' },
    { key: 'code', label: 'Code view', type: 'toggle' },
    { key: 'versions', label: 'Versions', type: 'toggle' },
    { key: 'actions', label: 'Copy button', type: 'toggle' },
    { key: 'streaming', label: 'Still writing', type: 'toggle' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassArtifactPanel') +
    jsx('GlassArtifactPanel', {
      title: 'Launch plan',
      subtitle: p.subtitle ? 'Document · Edited just now' : undefined,
      preview: { raw: '<LaunchPlan />' },
      code: p.code ? { raw: 'source' } : undefined,
      language: p.code ? 'html' : undefined,
      versions: p.versions ? 3 : undefined,
      version: p.versions ? { raw: 'version' } : undefined,
      onVersionChange: p.versions ? { raw: 'setVersion' } : undefined,
      menu: { raw: "[{ label: 'Download as PDF' }, { label: 'Publish' }]" },
      onClose: { raw: 'closePanel' },
      streaming: p.streaming || undefined,
      ...pickGlass(p),
    }),
  props: [
    ['title / subtitle / icon', 'ReactNode', '-', 'Header text and icon (a document icon by default).'],
    ['preview / children', 'ReactNode', '-', 'The rendered artifact.'],
    ['code / language', 'string', '-', 'Its source; adds the Preview / Code switch. The code view is a GlassCodeBlock with line numbers.'],
    ['view / defaultView / onViewChange', "'preview' | 'code'", "'preview'", 'Controlled or not.'],
    ['versions', 'number', '-', 'How many versions exist; > 1 shows the ‹ 2 / 3 › stepper.'],
    ['version / defaultVersion / onVersionChange', 'number', 'latest', '1-based, controlled or not.'],
    ['actions', 'ReactNode', '-', 'Buttons in the header.'],
    ['menu / onMenuSelect', 'object[] / (item) => void', '-', 'GlassMenu items for “…”.'],
    ['onClose', '() => void', '-', 'Shows ×.'],
    ['streaming', 'boolean', 'false', 'Still being written: “Writing…” and a caret in the code.'],
    ['surface', 'boolean', 'false', 'Its own surface (in GlassAppShell the panel already has one).'],
    ['labels', 'object', '-', 'preview, code, view, previous, next, version(n, total), more, close, generating.'],
    ...GLASS_PROPS,
  ],
};

export const SHARE_DIALOG_ENTRY = {
  slug: 'glass-share-dialog',
  name: 'Glass Share Dialog',
  tagline: 'The share window for a chat or project: who can see it (Private / Anyone with the link, or your own options) and the link with a Copy button. With no link yet, “Create link” calls you and shows progress.',
  Demo: ShareDialogDemo,
  defaults: glassValues({ existingLink: false, note: true, description: true }),
  controls: [
    { key: 'existingLink', label: 'Link already exists', type: 'toggle' },
    { key: 'note', label: 'Note under the link', type: 'toggle' },
    { key: 'description', label: 'Description', type: 'toggle' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassShareDialog', 'GlassButton') +
    jsx('GlassShareDialog', {
      trigger: { raw: '<GlassButton>Share</GlassButton>' },
      access: { raw: 'access' },
      onAccessChange: { raw: 'setAccess' },
      url: { raw: 'shareUrl' },
      onCreateLink: { raw: 'createLink' },
      note: p.note ? 'Messages you send after sharing aren’t added to the link.' : undefined,
      ...pickGlass(p),
    }),
  props: [
    ['open / defaultOpen / onOpenChange', 'boolean', '-', 'Controlled or not.'],
    ['trigger', 'ReactElement', '-', 'e.g. a Share button.'],
    ['title / description', 'ReactNode', "'Share chat'", 'Heading and a line under it.'],
    ['access / defaultAccess / onAccessChange', 'string', 'first option', 'Who can see it, controlled or not.'],
    ['accessOptions', '{ value, label, description? }[]', 'Private / Anyone with the link', 'The first option counts as private (no link shown).'],
    ['url', 'string', '-', 'The link, shown with a Copy button when not private.'],
    ['onCreateLink', '() => void | Promise', '-', 'When there is no url yet; a Promise shows progress on the button.'],
    ['onCopy', '(url) => void', '-', 'After copying.'],
    ['note / children', 'ReactNode', '-', 'Small print under the link; more content (people, expiry…).'],
    ['labels', 'object', '-', 'title, access, link, createLink, creating, done.'],
    ...GLASS_PROPS,
  ],
};

export const PROJECT_CARD_ENTRY = {
  slug: 'glass-project-card',
  name: 'Glass Project Card',
  tagline: 'One project in a grid: name, a short description, members, when it was updated, a label and a star. The whole card opens it; the “…” menu is its own button.',
  stageHeight: 'h-[600px]',
  Demo: ProjectCardDemo,
  defaults: glassValues({ descriptions: true, icons: false, badges: true, members: true, radius: 20, blur: 14, dim: true }),
  controls: [
    { key: 'descriptions', label: 'Descriptions', type: 'toggle' },
    { key: 'icons', label: 'Icons', type: 'toggle' },
    { key: 'badges', label: 'Labels', type: 'toggle' },
    { key: 'members', label: 'Members', type: 'toggle' },
    { key: 'radius', label: 'Radius', type: 'range', min: 0, max: 32, step: 1, unit: 'px' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassProjectCard') +
    jsx(
      'GlassProjectCard',
      {
        title: 'Website redesign',
        description: p.descriptions ? 'New landing page, pricing page and onboarding flow.' : undefined,
        updated: 'Updated 2 hours ago',
        badge: p.badges ? 'Shared' : undefined,
        starred: true,
        members: p.members ? { raw: "[{ name: 'Maya Okafor' }, { name: 'Leo Brandt' }]" } : undefined,
        href: '/projects/website-redesign',
        actions: { raw: "[{ label: 'Rename' }, { label: 'Delete', tone: 'negative' }]" },
        onAction: { raw: '(item) => handle(item)' },
        radius: p.radius,
        ...pickGlass(p),
      },
      null,
      { radius: 20 },
    ),
  props: [
    ['title / description', 'ReactNode', '-', 'Name, and a description clamped to `lines`.'],
    ['updated / badge / starred', 'ReactNode / ReactNode / boolean', '-', 'Footer text, a label (“Shared”) and a star.'],
    ['icon', 'ReactNode', '-', 'Before the title.'],
    ['members', '{ name, src? }[]', '-', 'Shown as an avatar group.'],
    ['href / onClick / linkAs', '-', '-', 'Open the project; the whole card is the link.'],
    ['actions / onAction', 'object[] / (item) => void', '-', 'GlassMenu items for “…”.'],
    ['lines', 'number', '2', 'Description lines before “…”.'],
    ...GLASS_PROPS,
  ],
};

export const FILE_CARD_ENTRY = {
  slug: 'glass-file-card',
  name: 'Glass File Card',
  tagline: 'A file in a message box, a message or a project: an icon by type (or a thumbnail), name and size, upload progress, an error with retry, and remove. A compact chip or a square tile.',
  Demo: FileCardDemo,
  defaults: glassValues({ appearance: 'chip', removable: true, uploading: true, error: true, radius: 14, blur: 14, dim: true }),
  controls: [
    { key: 'appearance', label: 'Appearance', type: 'select', options: ['chip', 'tile'] },
    { key: 'removable', label: 'Remove buttons', type: 'toggle' },
    { key: 'uploading', label: 'An upload in progress', type: 'toggle' },
    { key: 'error', label: 'A failed upload', type: 'toggle' },
    { key: 'radius', label: 'Radius', type: 'range', min: 0, max: 24, step: 1, unit: 'px' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassFileCard') +
    jsx('GlassFileCard', { file: { raw: 'file' }, progress: p.uploading ? { raw: 'percent' } : undefined, onRemove: p.removable ? { raw: 'remove' } : undefined, appearance: p.appearance, radius: p.radius, ...pickGlass(p) }, null, { appearance: 'chip', radius: 14 }),
  props: [
    ['file', 'File | Blob', '-', 'Name, size, type and an image thumbnail come from it.'],
    ['name / size / type / src', 'string / number / string / string', '-', 'Or give them yourself (src = thumbnail URL).'],
    ['meta', 'ReactNode', 'type · size', 'Replace the second line, e.g. “Added 2 min ago”.'],
    ['progress', 'number', '-', '0–100 while uploading (a bar and “Uploading · 42%”).'],
    ['error / onRetry', 'boolean | ReactNode / () => void', '-', 'Upload failed, with a Retry button.'],
    ['onRemove', '() => void', '-', 'Shows ×.'],
    ['onClick / href', '-', '-', 'Open the file.'],
    ['appearance', "'chip' | 'tile'", "'chip'", 'A compact row, or a square card with a big preview.'],
    ['formatBytes / fileKind', 'functions', '-', 'Also exported: 2048 → “2 KB”, and the type detection.'],
    ...GLASS_PROPS,
  ],
};

export const DROPZONE_ENTRY = {
  slug: 'glass-dropzone',
  name: 'Glass Dropzone',
  tagline: 'An area to add files: drop them on it, or click (or press Enter) to browse. Checks type and size, and says which files were left out.',
  Demo: DropzoneDemo,
  defaults: glassValues({ appearance: 'dashed', size: 'md', accept: '', maxSizeMb: 30, multiple: true, radius: 20 }),
  controls: [
    { key: 'appearance', label: 'Appearance', type: 'select', options: ['dashed', 'surface'] },
    { key: 'size', label: 'Size', type: 'select', options: ['sm', 'md', 'lg'] },
    { key: 'accept', label: 'Accept (e.g. image/*,.pdf)', type: 'text' },
    { key: 'maxSizeMb', label: 'Max size', type: 'range', min: 0, max: 100, step: 1, unit: ' MB' },
    { key: 'multiple', label: 'Several files', type: 'toggle' },
    { key: 'radius', label: 'Radius', type: 'range', min: 0, max: 32, step: 1, unit: 'px' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassDropzone') +
    jsx('GlassDropzone', { onFiles: { raw: '(files) => upload(files)' }, accept: p.accept || undefined, maxSize: p.maxSizeMb ? { raw: `${p.maxSizeMb} * 1024 * 1024` } : undefined, multiple: p.multiple ? undefined : false, appearance: p.appearance, size: p.size, radius: p.radius, ...pickGlass(p) }, null, { appearance: 'dashed', size: 'md', radius: 20 }),
  props: [
    ['onFiles', '(files: File[]) => void', '-', 'Accepted files.'],
    ['onReject', '({ file, reason }[]) => void', '-', 'Files left out (wrong type or too large); they are also listed in the zone.'],
    ['accept / maxSize / multiple', 'string / number / boolean', '- / - / true', 'Allowed types, bytes per file, one or several.'],
    ['icon / title / description / children', 'ReactNode', '-', 'Replace the default content.'],
    ['appearance', "'dashed' | 'surface'", "'dashed'", 'Dashed outline, or on glass.'],
    ['disabled / size', 'boolean / sm–lg', '-', ''],
    ['labels', 'object', '-', 'title, description, active, rejected(names), tooLarge(max), wrongType.'],
    ...GLASS_PROPS,
  ],
};

export const COPY_FIELD_ENTRY = {
  slug: 'glass-copy-field',
  name: 'Glass Copy Field',
  tagline: 'A read-only value with a Copy button: share links, API keys, install commands. The button shows “Copied ✓” for a moment; keys can be masked.',
  Demo: CopyFieldDemo,
  defaults: { size: 'md', icon: true, description: true, mask: true },
  controls: [
    { key: 'size', label: 'Size', type: 'select', options: ['sm', 'md', 'lg'] },
    { key: 'icon', label: 'Icon', type: 'toggle' },
    { key: 'description', label: 'Description', type: 'toggle' },
    { key: 'mask', label: 'Mask the key', type: 'toggle' },
  ],
  code: (p) => imp('GlassCopyField') + jsx('GlassCopyField', { label: 'Share link', value: { raw: 'url' }, description: p.description ? 'Anyone with the link can view this chat.' : undefined, size: p.size === 'md' ? undefined : p.size }),
  props: [
    ['value', 'string', "''", 'What is shown and copied.'],
    ['label / description / leading', 'ReactNode', '-', 'Above, below, and an icon before the value.'],
    ['mono / mask', 'boolean', 'false', 'Monospace (keys, commands) / dots instead of the value (still copied).'],
    ['onCopy', '(value) => void', '-', 'After copying.'],
    ['size', "'sm' | 'md' | 'lg'", "'md'", 'Height and text size.'],
    ['labels', 'object', '-', 'copy, copied, copyValue.'],
  ],
};

export const EMPTY_STATE_ENTRY = {
  slug: 'glass-empty-state',
  name: 'Glass Empty State',
  tagline: 'What a list or page shows when there’s nothing in it yet: an icon, a title, a line of help and the action that fills it. Also for “no results”.',
  Demo: EmptyStateDemo,
  defaults: glassValues({ preset: 'projects', appearance: 'surface', icon: true, size: 'md', radius: 20, blur: 14, dim: true }),
  controls: [
    {
      key: 'preset',
      label: 'Example',
      type: 'select',
      options: [
        { value: 'projects', label: 'No projects yet' },
        { value: 'search', label: 'No results' },
        { value: 'shared', label: 'Nothing shared' },
      ],
    },
    { key: 'appearance', label: 'Appearance', type: 'select', options: ['plain', 'dashed', 'surface'] },
    { key: 'icon', label: 'Icon', type: 'toggle' },
    { key: 'size', label: 'Size', type: 'select', options: ['sm', 'md', 'lg'] },
    { key: 'radius', label: 'Radius', type: 'range', min: 0, max: 32, step: 1, unit: 'px' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassEmptyState', 'GlassButton') +
    jsx('GlassEmptyState', { icon: p.icon ? { raw: '<Folder />' } : undefined, title: 'No projects yet', description: 'Projects keep chats, files and instructions together.', actions: { raw: '<GlassButton prominent>Create a project</GlassButton>' }, appearance: p.appearance, size: p.size, radius: p.radius, ...pickGlass(p) }, null, { appearance: 'plain', size: 'md', radius: 20 }),
  props: [
    ['icon / title / description / actions', 'ReactNode', '-', 'The content.'],
    ['appearance', "'plain' | 'dashed' | 'surface'", "'plain'", 'On the page, in a dashed box, or on glass.'],
    ['size', "'sm' | 'md' | 'lg'", "'md'", 'Padding and type sizes.'],
    ...GLASS_PROPS,
  ],
};
