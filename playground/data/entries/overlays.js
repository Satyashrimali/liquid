import { MenuDemo } from '../../demos/MenuDemo';
import { ModalDemo } from '../../demos/ModalDemo';
import { PopoverDemo } from '../../demos/PopoverDemo';
import { ToastDemo } from '../../demos/ToastDemo';
import { TooltipDemo } from '../../demos/TooltipDemo';
import { imp, jsx } from '../../lib/codegen';
import { GLASS_PROPS, glassControls, glassValues, pickColors, pickGlass } from '../glass';

const PLACEMENTS = ['bottom-start', 'bottom', 'bottom-end', 'top-start', 'top', 'top-end', 'left', 'right'];
const POPOVER_PROPS = [
  ['trigger', 'ReactElement', '-', 'The element that opens it. It gets onClick, id and aria-* props, so it must pass DOM props through (any native element, GlassButton…).'],
  ['open / defaultOpen', 'boolean', 'false', 'Controlled or uncontrolled.'],
  ['onOpenChange', '(open) => void', '-', 'Called when it opens or closes.'],
  ['placement', 'string', "'bottom-start'", 'top / bottom / left / right, plus -start or -end. Flips to the other side when there’s no room.'],
  ['offset', 'number', '8', 'Gap to the trigger in px.'],
  ['width', 'number | string', '-', 'Panel width. Default: fits the content.'],
];

export const MODAL_ENTRY = {
  slug: 'glass-modal',
  name: 'Glass Modal',
  tagline: 'Dialog on glass over a dimmed, blurred page. Built on the native <dialog>, so focus stays inside, the page behind can’t be clicked or scrolled, and Escape closes it. Set the placement to bottom, left or right for a sheet or drawer.',
  Demo: ModalDemo,
  defaults: glassValues({
    title: 'Delete 3 photos?', description: 'They’ll stay in Recently Deleted for 30 days.', body: '', confirm: 'Delete',
    placement: 'center', size: 'md', closeButton: true, dismissible: true, radius: 28, overlay: '',
  }),
  controls: [
    { key: 'title', label: 'Title', type: 'text' },
    { key: 'description', label: 'Description', type: 'text' },
    { key: 'body', label: 'Body', type: 'text' },
    { key: 'confirm', label: 'Confirm button', type: 'text' },
    { key: 'placement', label: 'Placement', type: 'select', options: ['center', 'top', 'bottom', 'left', 'right'] },
    { key: 'size', label: 'Size', type: 'select', options: ['sm', 'md', 'lg', 'full'] },
    { key: 'closeButton', label: 'Close button', type: 'toggle' },
    { key: 'dismissible', label: 'Escape / backdrop closes', type: 'toggle' },
    { key: 'radius', label: 'Radius', type: 'range', min: 0, max: 48, step: 1, unit: 'px' },
    { key: 'overlay', label: 'Backdrop colour', type: 'color' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassModal', 'GlassButton') +
    'const [open, setOpen] = useState(false);\n\n' +
    jsx(
      'GlassModal',
      {
        open: { raw: 'open' },
        onOpenChange: { raw: 'setOpen' },
        trigger: { raw: `<GlassButton>${p.placement === 'center' || p.placement === 'top' ? 'Open dialog' : 'Open sheet'}</GlassButton>` },
        title: p.title || undefined,
        description: p.description || undefined,
        placement: p.placement,
        size: p.size,
        closeButton: p.closeButton,
        dismissible: p.dismissible,
        radius: p.radius,
        colors: pickColors({ overlay: p.overlay }),
        footer: { raw: `(\n    <>\n      <GlassButton onClick={() => setOpen(false)}>Cancel</GlassButton>\n      <GlassButton prominent onClick={() => setOpen(false)}>${p.confirm}</GlassButton>\n    </>\n  )` },
        ...pickGlass(p),
      },
      p.body || null,
      { placement: 'center', size: 'md', closeButton: true, dismissible: true, radius: 28 },
    ),
  props: [
    ['open / defaultOpen', 'boolean', 'false', 'Controlled or uncontrolled.'],
    ['onOpenChange', '(open) => void', '-', 'Called on open and on every way of closing (Escape, backdrop, × button).'],
    ['trigger', 'ReactElement', '-', 'Optional element that opens it. Focus goes back to it on close.'],
    ['title / description', 'ReactNode', '-', 'Heading and supporting text; also the dialog’s accessible name and description.'],
    ['children', 'ReactNode | ({ close }) => ReactNode', '-', 'The body. Scrolls when it’s taller than the screen.'],
    ['footer', 'ReactNode | ({ close }) => ReactNode', '-', 'Actions row, right-aligned.'],
    ['placement', "'center' | 'top' | 'bottom' | 'left' | 'right'", "'center'", 'bottom is a sheet; left and right are full-height drawers.'],
    ['size', "'sm' | 'md' | 'lg' | 'full'", "'md'", 'Padding, type size and default width (400 / 520 / 720 / full).'],
    ['width', 'number | string', '-', 'Overrides the size’s width.'],
    ['closeButton', 'boolean', 'true', 'The × in the corner.'],
    ['dismissible', 'boolean', 'true', 'Escape and a press on the backdrop close it. Turn off for steps that must be finished.'],
    ['colors', 'object', '-', 'overlay is the dim behind the dialog; plus background, text, muted, divider…'],
    ['labels', 'object', 'MODAL_LABELS', 'close.'],
    ['classNames', 'object', '-', 'dialog (takes backdrop: classes), panel, header, title, description, close, body, footer.'],
    ['ref, ...rest', '-', '-', 'ref goes to the <dialog>; className, style and other props to the glass panel.'],
    ...GLASS_PROPS,
  ],
};

export const POPOVER_ENTRY = {
  slug: 'glass-popover',
  name: 'Glass Popover',
  tagline: 'A glass panel that opens next to its trigger: filters, quick settings, a share sheet or a small form. Escape or a press outside closes it. It lives in the top layer, so no card or scroll area can clip it.',
  Demo: PopoverDemo,
  defaults: glassValues({ placement: 'bottom-start', offset: 8, width: 280, matchWidth: false, radius: 20, dividerColor: '' }),
  controls: [
    { key: 'placement', label: 'Placement', type: 'select', options: PLACEMENTS },
    { key: 'offset', label: 'Offset', type: 'range', min: 0, max: 32, step: 1, unit: 'px' },
    { key: 'width', label: 'Width', type: 'range', min: 180, max: 420, step: 1, unit: 'px' },
    { key: 'matchWidth', label: 'At least trigger width', type: 'toggle' },
    { key: 'radius', label: 'Radius', type: 'range', min: 0, max: 40, step: 1, unit: 'px' },
    { key: 'dividerColor', label: 'Divider colour', type: 'color' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassPopover', 'GlassButton') +
    jsx(
      'GlassPopover',
      {
        trigger: { raw: '<GlassButton>Filters</GlassButton>' },
        placement: p.placement,
        offset: p.offset,
        width: p.width,
        matchWidth: p.matchWidth,
        radius: p.radius,
        colors: pickColors({ divider: p.dividerColor }),
        ...pickGlass(p),
      },
      '{({ close }) => (\n    <FiltersForm onApply={close} />\n  )}',
      { placement: 'bottom-start', offset: 8, matchWidth: false, radius: 20 },
    ),
  props: [
    ...POPOVER_PROPS,
    ['children', 'ReactNode | ({ close }) => ReactNode', '-', 'Panel content. Focus moves to the first control inside when it opens.'],
    ['matchWidth', 'boolean', 'false', 'At least as wide as the trigger.'],
    ['dismissible', 'boolean', 'true', 'Close on Escape and on a press outside.'],
    ['autoFocus', 'boolean', 'true', 'Move focus into the panel on open.'],
    ['role', 'string', "'dialog'", 'ARIA role of the panel.'],
    ['classNames', 'object', '-', 'root (the positioned wrapper), panel.'],
    ['ref, ...rest', '-', '-', 'ref, className, style and other props go to the glass panel.'],
    ...GLASS_PROPS,
  ],
};

export const MENU_ENTRY = {
  slug: 'glass-menu',
  name: 'Glass Menu',
  tagline: 'Dropdown menu of actions on glass. Arrow keys move, Enter picks, Escape closes. Items take icons, shortcuts, descriptions, check marks, a danger tone and submenus; separators and labels group them.',
  Demo: MenuDemo,
  defaults: glassValues({ placement: 'bottom-start', size: 'md', icons: true, shortcuts: true, descriptions: false, groupLabels: false, submenus: true, disableOne: false, radius: 16, hoverColor: '', dangerColor: '' }),
  controls: [
    { key: 'placement', label: 'Placement', type: 'select', options: PLACEMENTS },
    { key: 'size', label: 'Size', type: 'select', options: ['sm', 'md', 'lg'] },
    { key: 'icons', label: 'Icons', type: 'toggle' },
    { key: 'shortcuts', label: 'Shortcuts', type: 'toggle' },
    { key: 'descriptions', label: 'Descriptions', type: 'toggle' },
    { key: 'groupLabels', label: 'Group labels', type: 'toggle' },
    { key: 'submenus', label: 'Submenu (Move to ›)', type: 'toggle' },
    { key: 'disableOne', label: 'A disabled item', type: 'toggle' },
    { key: 'radius', label: 'Radius', type: 'range', min: 0, max: 32, step: 1, unit: 'px' },
    { key: 'hoverColor', label: 'Highlight colour', type: 'color' },
    { key: 'dangerColor', label: 'Delete colour', type: 'color' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassMenu', 'GlassButton') +
    (p.icons ? "import { Share, Copy, Trash } from 'lucide-react';\n\n" : '') +
    jsx(
      'GlassMenu',
      {
        trigger: { raw: '<GlassButton>Options</GlassButton>' },
        items: {
          raw: `[\n    ${[
            p.groupLabels && "{ type: 'label', label: 'File' }",
            `{ label: 'Share'${p.icons ? ', icon: <Share />' : ''}${p.shortcuts ? ", shortcut: '⌘S'" : ''}, onSelect: share }`,
            `{ label: 'Duplicate'${p.icons ? ', icon: <Copy />' : ''}${p.shortcuts ? ", shortcut: '⌘D'" : ''} }`,
            "{ label: 'Pinned', checked: pinned, keepOpen: true, onSelect: togglePin }",
            p.submenus
              ? `{ label: 'Move to', items: [{ label: 'Website redesign' }, { label: 'Archive', items: years }]${p.disableOne ? ', disabled: true' : ''} }`
              : p.disableOne && "{ label: 'Move to…', disabled: true }",
            "{ type: 'separator' }",
            `{ label: 'Delete'${p.icons ? ', icon: <Trash />' : ''}, tone: 'negative'${p.dangerColor ? `, color: '${p.dangerColor}'` : ''} }`,
          ]
            .filter(Boolean)
            .join(',\n    ')},\n  ]`,
        },
        onSelect: { raw: '(item) => console.log(item.label)' },
        placement: p.placement,
        size: p.size,
        radius: p.radius,
        colors: pickColors({ hover: p.hoverColor }),
        ...pickGlass(p),
      },
      null,
      { placement: 'bottom-start', size: 'md', radius: 16 },
    ),
  props: [
    ['items', 'object[]', '[]', '{ label, icon?, shortcut?, description?, onSelect?, href?, disabled?, checked?, tone?, color?, keepOpen?, items?, className?, style? }, or { type: "separator" } / { type: "label", label }. An item with items opens a submenu (hover, → or Enter; ← or Escape closes it).'],
    ['submenuPlacement', 'string', "'right-start'", 'Where submenus open. Flips when there’s no room.'],
    ['submenuWidth', 'number | string', '-', 'Width of submenus. Default: fits the content.'],
    ['onSelect', '(item, event) => void', '-', 'Called for every item picked (after the item’s own onSelect).'],
    ['closeOnSelect', 'boolean', 'true', 'Close after picking. An item’s keepOpen overrides it.'],
    ['renderItem', '(item, { index }) => ReactNode', '-', 'Replace the content of a row.'],
    ['linkAs', 'ElementType', "'a'", 'Component for items with href, e.g. a router Link (gets `to`).'],
    ['size', "'sm' | 'md' | 'lg'", "'md'", 'Row height and text size.'],
    ...POPOVER_PROPS,
    ['classNames', 'object', '-', 'root, panel, item, icon, label, description, shortcut, check, separator, groupLabel.'],
    ...GLASS_PROPS,
  ],
};

export const TOOLTIP_ENTRY = {
  slug: 'glass-tooltip',
  name: 'Glass Tooltip',
  tagline: 'A short label in a glass bubble with an arrow, shown while the pointer rests on its trigger or it has keyboard focus. It stays while you move onto it, flips when there’s no room, and Escape hides it.',
  Demo: TooltipDemo,
  defaults: glassValues({ placement: 'top', arrow: true, delay: 400, size: 'md', maxWidth: 260, long: false, pinned: false, radius: 10, background: '', thickness: 8, refraction: 30, shadow: 0.35 }),
  controls: [
    { key: 'placement', label: 'Placement', type: 'select', options: ['top', 'bottom', 'left', 'right', 'top-start', 'top-end', 'bottom-start', 'bottom-end'] },
    { key: 'arrow', label: 'Arrow', type: 'toggle' },
    { key: 'delay', label: 'Delay', type: 'range', min: 0, max: 1500, step: 50, unit: 'ms' },
    { key: 'size', label: 'Size', type: 'select', options: ['sm', 'md', 'lg'] },
    { key: 'maxWidth', label: 'Max width', type: 'range', min: 120, max: 420, step: 1, unit: 'px' },
    { key: 'long', label: 'Long text (first)', type: 'toggle' },
    { key: 'pinned', label: 'Open from the start (first)', type: 'toggle' },
    { key: 'radius', label: 'Radius', type: 'range', min: 0, max: 24, step: 1, unit: 'px' },
    { key: 'background', label: 'Background', type: 'color' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassTooltip', 'GlassButton') +
    jsx(
      'GlassTooltip',
      {
        content: 'Share',
        placement: p.placement,
        arrow: p.arrow ? undefined : { raw: 'false' },
        delay: p.delay,
        size: p.size,
        maxWidth: p.maxWidth,
        radius: p.radius,
        colors: pickColors({ background: p.background }),
        ...pickGlass(p),
      },
      '<GlassButton aria-label="Share"><Share /></GlassButton>',
      { placement: 'top', delay: 400, size: 'md', maxWidth: 260, radius: 10, thickness: 8, refraction: 30, shadow: 0.35 },
    ),
  props: [
    ['content', 'ReactNode', '-', 'What the bubble says. Keep it short; it isn’t shown on touch screens.'],
    ['children', 'ReactElement', '-', 'The trigger. Gets aria-describedby and pointer / focus handlers. A plain string is wrapped in a focusable span.'],
    ['placement', 'string', "'top'", 'top / bottom / left / right, plus -start or -end. Flips when there’s no room.'],
    ['delay / closeDelay', 'number', '400 / 100', 'ms of hovering before it shows / before it hides. Keyboard focus shows it at once.'],
    ['arrow', 'boolean', 'true', 'Arrow pointing at the trigger.'],
    ['open / defaultOpen / onOpenChange', '-', '-', 'Control it yourself.'],
    ['disabled', 'boolean', 'false', 'Never show.'],
    ['maxWidth', 'number | string', '260', 'Text wraps beyond this.'],
    ['size', "'sm' | 'md' | 'lg'", "'md'", 'Padding and text size.'],
    ['classNames', 'object', '-', 'root, bubble, arrow.'],
    ...GLASS_PROPS,
  ],
};

export const TOAST_ENTRY = {
  slug: 'glass-toast',
  name: 'Glass Toast',
  tagline: 'Notifications that stack in a corner and close on their own. Render <GlassToaster /> once, then call toast() from anywhere: success, error, warning and info tones, an action button, and in-place updates for loading → done.',
  Demo: ToastDemo,
  defaults: glassValues({ position: 'bottom-right', duration: 4000, max: 4, width: 360, size: 'md', closeButton: true, radius: 18, actionColor: '' }),
  controls: [
    { key: 'position', label: 'Position', type: 'select', options: ['top-left', 'top-center', 'top-right', 'bottom-left', 'bottom-center', 'bottom-right'] },
    { key: 'duration', label: 'Duration', type: 'range', min: 1000, max: 10000, step: 250, unit: 'ms' },
    { key: 'max', label: 'Max visible', type: 'range', min: 1, max: 8, step: 1 },
    { key: 'width', label: 'Width', type: 'range', min: 240, max: 480, step: 1, unit: 'px' },
    { key: 'size', label: 'Size', type: 'select', options: ['sm', 'md', 'lg'] },
    { key: 'closeButton', label: 'Close button', type: 'toggle' },
    { key: 'radius', label: 'Radius', type: 'range', min: 0, max: 32, step: 1, unit: 'px' },
    { key: 'actionColor', label: 'Action button colour', type: 'color' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassToaster', 'toast') +
    '// Once, near the root of your app:\n' +
    jsx(
      'GlassToaster',
      {
        position: p.position,
        duration: p.duration,
        max: p.max,
        width: p.width,
        size: p.size,
        closeButton: p.closeButton,
        radius: p.radius,
        colors: pickColors({ field: p.actionColor }),
        ...pickGlass(p),
      },
      null,
      { position: 'bottom-right', duration: 4000, max: 4, width: 360, size: 'md', closeButton: true, radius: 18 },
    ) +
    "\n\n// Then anywhere:\ntoast('Draft saved');\ntoast.success('Payment received', { description: '$48.00 from Maya Okafor' });\ntoast.error('Upload failed', { action: { label: 'Retry', onClick: retry } });\n\nconst id = toast({ title: 'Uploading…', duration: Infinity });\ntoast({ id, title: 'Uploaded', tone: 'positive' }); // updates it in place",
  props: [
    ['toast(title, options?)', 'function', '-', 'Shows a toast, returns its id. Options: description, tone, icon, action { label, onClick }, duration, dismissible, id, className, style. Same id again = update in place.'],
    ['toast.success / error / warning / info', 'function', '-', 'toast() with that tone.'],
    ['toast.dismiss(id?)', 'function', '-', 'Close one toast, or all of them.'],
    ['position', 'string', "'bottom-right'", 'top- or bottom- with left, center or right. Top positions put the newest on top.'],
    ['duration', 'number', '4000', 'ms before a toast closes; Infinity keeps it. Paused while hovered or focused.'],
    ['max', 'number', '4', 'Most toasts shown at once; the rest wait their turn.'],
    ['gap / offset', 'number', '10 / 16', 'px between toasts / from the screen edge.'],
    ['width', 'number | string', '360', 'Toast width.'],
    ['closeButton', 'boolean', 'true', 'The × on each toast (a toast with dismissible: false has none).'],
    ['size', "'sm' | 'md' | 'lg'", "'md'", 'Padding and text size.'],
    ['renderToast', '(toast, { dismiss }) => ReactNode', '-', 'Replace a toast’s content entirely.'],
    ['labels', 'object', 'TOASTER_LABELS', 'region, dismiss.'],
    ['classNames', 'object', '-', 'root, toast, icon, content, title, description, action, close. A toast’s own className / style apply too.'],
    ...GLASS_PROPS,
  ],
};
