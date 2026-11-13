import { AccountButtonDemo } from '../../demos/AccountButtonDemo';
import { AppShellDemo } from '../../demos/AppShellDemo';
import { ConversationListDemo } from '../../demos/ConversationListDemo';
import { ModelPickerDemo } from '../../demos/ModelPickerDemo';
import { ChatComposerDemo } from '../../demos/ChatComposerDemo';
import { CodeBlockDemo } from '../../demos/CodeBlockDemo';
import { MarkdownDemo } from '../../demos/MarkdownDemo';
import { MessageActionsDemo } from '../../demos/MessageActionsDemo';
import { MessageDemo } from '../../demos/MessageDemo';
import { StreamingTextDemo } from '../../demos/StreamingTextDemo';
import { ThinkingBlockDemo } from '../../demos/ThinkingBlockDemo';
import { TypingIndicatorDemo } from '../../demos/TypingIndicatorDemo';
import { imp, jsx } from '../../lib/codegen';
import { GLASS_PROPS, glassControls, glassValues, pickColors, pickGlass } from '../glass';

/* AI chat: the building blocks of a chat app (shell, chat list, account, model picker). */

const PLACEMENTS = ['bottom-start', 'bottom-end', 'top-start', 'top-end', 'right-start', 'right-end'];

export const APP_SHELL_ENTRY = {
  slug: 'glass-app-shell',
  name: 'Glass App Shell',
  tagline: 'Page layout for AI chat apps and other tools: a sidebar, the main area and a side panel on the right that people resize by dragging. On phones the sidebar becomes a drawer and the panel a full-width sheet.',
  stageHeight: 'h-[680px]',
  Demo: AppShellDemo,
  defaults: glassValues({ panelMaterial: 'solid', panelSurface: true, resizable: true, gap: 8 }),
  controls: [
    {
      key: 'panelMaterial',
      label: 'Panel material',
      type: 'select',
      options: [
        { value: 'solid', label: 'Solid (recommended for content)' },
        { value: 'glass', label: 'Liquid glass' },
      ],
    },
    { key: 'panelSurface', label: 'Panel surface', type: 'toggle' },
    { key: 'resizable', label: 'Resizable panel', type: 'toggle' },
    { key: 'gap', label: 'Gap', type: 'range', min: 0, max: 24, step: 1, unit: 'px' },
    ...glassControls('material'),
  ],
  code: (p) =>
    imp('GlassAppShell', 'GlassSidebar', 'GlassConversationList', 'GlassAccountButton', 'GlassModelPicker') +
    "const [panelOpen, setPanelOpen] = useState(true);\n\n" +
    jsx(
      'GlassAppShell',
      {
        sidebar: { raw: '<GlassSidebar height="100%" items={nav} footer={<GlassAccountButton name="Maya Okafor" menu={accountMenu} />}>\n    <GlassConversationList sections={chats} />\n  </GlassSidebar>' },
        header: { raw: '({ narrow, toggleSidebar }) => <ChatHeader showMenu={narrow} onMenu={toggleSidebar} />' },
        panel: { raw: '<ArtifactView />' },
        panelTitle: 'Launch plan.md',
        panelOpen: { raw: 'panelOpen' },
        onPanelOpenChange: { raw: 'setPanelOpen' },
        material: p.panelMaterial,
        panelSurface: p.panelSurface ? undefined : false,
        resizable: p.resizable ? undefined : false,
        gap: p.gap,
        ...pickGlass({ ...p, material: undefined }),
      },
      '<Conversation />',
      { gap: 8 },
    ),
  props: [
    ['sidebar', 'ReactNode', '-', 'Left column, e.g. a GlassSidebar with height="100%". Becomes a drawer below the breakpoint.'],
    ['header', 'ReactNode | (ctx) => ReactNode', '-', 'Bar at the top of the main area. ctx = { narrow, sidebarOpen, setSidebarOpen, toggleSidebar, panelOpen, setPanelOpen }.'],
    ['children', 'ReactNode | (ctx) => ReactNode', '-', 'The main area. It scrolls on its own.'],
    ['panel', 'ReactNode | (ctx) => ReactNode', '-', 'Right-hand panel (artifact, document, details).'],
    ['panelTitle', 'ReactNode', '-', 'The panel’s accessible name, and its title on phones.'],
    ['panelOpen / defaultPanelOpen / onPanelOpenChange', 'boolean', 'true', 'Show or hide the panel, controlled or not.'],
    ['panelWidth / defaultPanelWidth / onPanelWidthChange', 'number', '440', 'Panel width in px, controlled or not.'],
    ['minPanelWidth / maxPanelWidth', 'number', '300 / 900', 'Limits while resizing.'],
    ['resizable', 'boolean', 'true', 'Drag handle between the main area and the panel. ← / → move it, Shift for bigger steps, double-click resets.'],
    ['panelSurface', 'boolean', 'true', 'Put the panel on a glass surface. For a panel full of text, material="solid" is recommended (see Design guidelines).'],
    ['sidebarOpen / defaultSidebarOpen / onSidebarOpenChange', 'boolean', 'false', 'The phone drawer, controlled or not.'],
    ['breakpoint', 'number', '768', 'Viewport width in px below which the phone layout is used.'],
    ['height', 'number | string', "'100dvh'", 'Use "100%" inside a box.'],
    ['gap / padding', 'number', '8 / 8', 'Space between and around the parts, in px.'],
    ['labels', 'object', '-', 'resize, panel, sidebar: accessible names.'],
    ['classNames', 'object', '-', 'root, sidebar, main, header, content, handle, panel.'],
    ...GLASS_PROPS,
  ],
};

export const CONVERSATION_LIST_ENTRY = {
  slug: 'glass-conversation-list',
  name: 'Glass Conversation List',
  tagline: 'The list of chats in an AI app: Starred and Recents sections, the open chat highlighted, a “…” menu on each row with submenus, rename in place, times, and a hint when a section is empty. Put it in a sidebar, or on its own surface for a full Chats page.',
  stageHeight: 'h-[560px]',
  Demo: ConversationListDemo,
  defaults: glassValues({
    size: 'md', showTime: false, showActions: 'hover', icons: false, starredSection: true, emptyStarred: false, collapsible: true,
    surface: true, width: 320, radius: 20, activeColor: '', hoverColor: '',
  }),
  controls: [
    { key: 'size', label: 'Size', type: 'select', options: ['sm', 'md', 'lg'] },
    { key: 'showTime', label: 'Times', type: 'toggle' },
    { key: 'showActions', label: '“…” button', type: 'select', options: ['hover', 'always', 'never'] },
    { key: 'icons', label: 'Icons', type: 'toggle' },
    { key: 'starredSection', label: 'Starred section', type: 'toggle' },
    { key: 'emptyStarred', label: 'Empty Starred', type: 'toggle' },
    { key: 'collapsible', label: 'Recents folds', type: 'toggle' },
    { key: 'surface', label: 'Own surface', type: 'toggle' },
    { key: 'width', label: 'Width', type: 'range', min: 220, max: 460, step: 1, unit: 'px' },
    { key: 'radius', label: 'Radius', type: 'range', min: 0, max: 32, step: 1, unit: 'px' },
    { key: 'activeColor', label: 'Open chat highlight', type: 'color' },
    { key: 'hoverColor', label: 'Hover highlight', type: 'color' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassConversationList') +
    "import { Star, Pencil, FolderPlus, Trash } from 'lucide-react';\n\n" +
    "const [open, setOpen] = useState('c3');\n\n" +
    jsx(
      'GlassConversationList',
      {
        sections: {
          raw: `[\n    ${p.starredSection ? "{ title: 'Starred', items: starred, empty: 'Star chats you use often' },\n    " : ''}{ title: 'Recents', items: recents${p.collapsible ? ', collapsible: true' : ''} },\n  ]`,
        },
        value: { raw: 'open' },
        onChange: { raw: 'setOpen' },
        actions: {
          raw: "[\n    { value: 'star', label: 'Star', icon: <Star /> },\n    { value: 'rename', label: 'Rename', icon: <Pencil /> },\n    { value: 'project', label: 'Add to project', icon: <FolderPlus />, items: projects },\n    { type: 'separator' },\n    { value: 'delete', label: 'Delete', icon: <Trash />, tone: 'negative' },\n  ]",
        },
        onAction: { raw: '(action, chat) => handle(action.value, chat)' },
        onRename: { raw: '(chat, title) => rename(chat.value, title)' },
        showTime: p.showTime,
        showActions: p.showActions,
        size: p.size,
        surface: p.surface,
        radius: p.surface ? p.radius : undefined,
        colors: pickColors({ active: p.activeColor, hover: p.hoverColor }),
        ...pickGlass(p),
      },
      null,
      { showActions: 'hover', size: 'md', radius: 20 },
    ),
  props: [
    ['sections', '{ title?, items, collapsible?, defaultCollapsed?, empty? }[]', '-', 'Groups of chats, e.g. Starred + Recents. empty is shown when a section has no chats.'],
    ['items', 'object[]', '-', 'One untitled section instead. Item: { value, title, time?, icon?, href?, subtitle?, badge?, disabled?, className?, style? }.'],
    ['value / defaultValue / onChange', 'string', '-', 'The open chat, controlled or not.'],
    ['actions', 'object[] | (item) => object[]', '-', 'GlassMenu items for each row’s “…” menu. Submenus (items) are allowed. An action with value "rename" starts renaming.'],
    ['onAction', '(action, item) => void', '-', 'An action was picked, with the chat it belongs to.'],
    ['onRename', '(item, title) => void', '-', 'Turns on rename in place (also by double-clicking a title). Enter saves, Escape cancels.'],
    ['showTime', 'boolean', 'false', 'Each item’s time on the right; it hides while the “…” button shows.'],
    ['showActions', "'hover' | 'always' | 'never'", "'hover'", 'When the “…” button shows. On touch screens it always shows.'],
    ['size', "'sm' | 'md' | 'lg'", "'md'", 'Row height and text size.'],
    ['surface', 'boolean', 'false', 'Own glass surface. Leave off inside a GlassSidebar so glass isn’t stacked on glass.'],
    ['linkAs', 'ElementType', "'a'", 'For items with href, e.g. a router Link (gets `to`).'],
    ['renderItem', '(item, { active, index }) => ReactNode', '-', 'Replace a row’s content.'],
    ['labels', 'object', '-', 'list, more(title), rename, untitled.'],
    ['classNames', 'object', '-', 'root, section, sectionTitle, list, row, link, icon, title, time, more, empty, input.'],
    ...GLASS_PROPS,
  ],
};

export const ACCOUNT_BUTTON_ENTRY = {
  slug: 'glass-account-button',
  name: 'Glass Account Button',
  tagline: 'The signed-in person at the bottom of an app sidebar: avatar, name and plan or email. Opens the account menu (settings, language, help, log out) with submenus. Shrinks to the avatar in a collapsed sidebar.',
  Demo: AccountButtonDemo,
  defaults: glassValues({ menu: true, menuHeader: true, subtitle: 'plan', status: false, placement: 'top-start', collapsed: false, size: 'md', width: 280, radius: 16 }),
  controls: [
    { key: 'menu', label: 'Menu', type: 'toggle' },
    { key: 'menuHeader', label: 'Email at the top of the menu', type: 'toggle' },
    {
      key: 'subtitle',
      label: 'Second line',
      type: 'select',
      options: [
        { value: 'plan', label: 'Plan' },
        { value: 'email', label: 'Email' },
        { value: 'none', label: 'None' },
      ],
    },
    { key: 'status', label: 'Online dot', type: 'toggle' },
    { key: 'placement', label: 'Menu placement', type: 'select', options: PLACEMENTS },
    { key: 'collapsed', label: 'Collapsed (avatar only)', type: 'toggle' },
    { key: 'size', label: 'Size', type: 'select', options: ['sm', 'md', 'lg'] },
    { key: 'width', label: 'Width', type: 'range', min: 200, max: 360, step: 1, unit: 'px' },
    { key: 'radius', label: 'Menu radius', type: 'range', min: 0, max: 32, step: 1, unit: 'px' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassAccountButton') +
    "import { Settings, Globe, LogOut } from 'lucide-react';\n\n" +
    jsx(
      'GlassAccountButton',
      {
        name: 'Maya Okafor',
        subtitle: p.subtitle === 'plan' ? 'Pro plan' : p.subtitle === 'email' ? 'maya@aurora.app' : undefined,
        avatar: p.status ? { raw: "{ status: 'online' }" } : undefined,
        menuHeader: p.menu && p.menuHeader ? 'maya@aurora.app' : undefined,
        menu: p.menu
          ? {
              raw: "[\n    { label: 'Settings', icon: <Settings />, shortcut: '⇧⌘,' },\n    { label: 'Language', icon: <Globe />, items: languages },\n    { type: 'separator' },\n    { label: 'Log out', icon: <LogOut /> },\n  ]",
            }
          : undefined,
        onSelect: p.menu ? { raw: '(item) => handle(item)' } : undefined,
        placement: p.placement,
        collapsed: p.collapsed,
        size: p.size,
        radius: p.radius,
        ...pickGlass(p),
      },
      null,
      { placement: 'top-start', size: 'md', radius: 16 },
    ),
  props: [
    ['name', 'string', '-', 'Shown next to the avatar; also the avatar’s initials and colour.'],
    ['subtitle', 'ReactNode', '-', 'Second line: plan, email or workspace.'],
    ['src', 'string', '-', 'Avatar photo (falls back to initials).'],
    ['avatar', 'object', '-', 'Extra GlassAvatar props, e.g. { status: "online" }.'],
    ['menu', 'object[]', '-', 'GlassMenu items, submenus allowed. Without it the row is a plain button (use onClick).'],
    ['menuHeader', 'ReactNode', '-', 'Small muted line at the top of the menu, e.g. the email.'],
    ['onSelect', '(item, event) => void', '-', 'Any menu item picked, submenus included.'],
    ['placement', 'string', "'top-start'", 'Where the menu opens. Flips when there’s no room.'],
    ['menuWidth', 'number | string', 'button width', 'Menu width; by default as wide as the button (at least 240).'],
    ['trailing', 'ReactNode', 'chevrons', 'Replace the up/down chevron at the right end.'],
    ['collapsed', 'boolean', 'false', 'Avatar only, for a collapsed sidebar rail.'],
    ['size', "'sm' | 'md' | 'lg'", "'md'", 'Avatar and text size.'],
    ['classNames', 'object', '-', 'root, avatar, name, subtitle, trailing, menu.'],
    ...GLASS_PROPS,
  ],
};

export const MODEL_PICKER_ENTRY = {
  slug: 'glass-model-picker',
  name: 'Glass Model Picker',
  tagline: 'Model switcher for an AI chat box: a small “Model · Effort” button that opens the models with descriptions and badges, a More models fold, an effort control and an extended-thinking switch.',
  Demo: ModelPickerDemo,
  defaults: glassValues({ effort: true, thinking: true, moreModels: true, showEffortInTrigger: true, placement: 'bottom-end', size: 'sm', width: 300, radius: 18 }),
  controls: [
    { key: 'effort', label: 'Effort control', type: 'toggle' },
    { key: 'thinking', label: 'Thinking switch', type: 'toggle' },
    { key: 'moreModels', label: 'More models', type: 'toggle' },
    { key: 'showEffortInTrigger', label: 'Effort on the button', type: 'toggle' },
    { key: 'placement', label: 'Placement', type: 'select', options: PLACEMENTS },
    { key: 'size', label: 'Size', type: 'select', options: ['sm', 'md'] },
    { key: 'width', label: 'Panel width', type: 'range', min: 240, max: 400, step: 1, unit: 'px' },
    { key: 'radius', label: 'Radius', type: 'range', min: 0, max: 32, step: 1, unit: 'px' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassModelPicker') +
    "const models = [\n  { value: 'aurora-pro', label: 'Aurora Pro', description: 'Most capable, for complex work' },\n  { value: 'aurora', label: 'Aurora', description: 'Smart and fast, for everyday tasks', badge: 'New' },\n  { value: 'aurora-flash', label: 'Aurora Flash', description: 'Fastest', effort: false },\n" +
    (p.moreModels ? "  { value: 'aurora-2-pro', label: 'Aurora 2 Pro', description: 'Previous generation', more: true },\n" : '') +
    '];\n\n' +
    jsx(
      'GlassModelPicker',
      {
        models: { raw: 'models' },
        value: { raw: 'model' },
        onChange: { raw: 'setModel' },
        efforts: p.effort ? undefined : false,
        effort: p.effort ? { raw: 'effort' } : undefined,
        onEffortChange: p.effort ? { raw: 'setEffort' } : undefined,
        thinking: p.thinking ? { raw: 'thinking' } : undefined,
        onThinkingChange: p.thinking ? { raw: 'setThinking' } : undefined,
        showEffortInTrigger: p.showEffortInTrigger ? undefined : false,
        placement: p.placement,
        size: p.size,
        width: p.width,
        radius: p.radius,
        ...pickGlass(p),
      },
      null,
      { placement: 'bottom-end', size: 'sm', width: 300, radius: 18 },
    ),
  props: [
    ['models', '{ value, label, description?, badge?, disabled?, more?, effort? }[]', '[]', 'more: true puts a model under “More models”. effort: false hides the effort control while that model is picked.'],
    ['value / defaultValue / onChange', 'string', 'first model', 'The picked model, controlled or not.'],
    ['efforts', '{ value, label }[] | false', 'Low / Medium / High', 'Effort levels. false hides the control.'],
    ['effort / defaultEffort / onEffortChange', 'string', "'high'", 'Controlled or not.'],
    ['thinking / defaultThinking / onThinkingChange', 'boolean', '-', 'Shows the extended-thinking switch when any of them is set.'],
    ['showEffortInTrigger', 'boolean', 'true', 'Show the effort next to the model name on the button.'],
    ['trigger', 'ReactElement', '-', 'Replace the default button.'],
    ['placement', 'string', "'bottom-end'", 'Where the panel opens. Flips up when there’s no room below.'],
    ['width', 'number | string', '300', 'Panel width.'],
    ['size', "'sm' | 'md'", "'sm'", 'Button and row size.'],
    ['open / defaultOpen / onOpenChange', 'boolean', 'false', 'The panel, controlled or not.'],
    ['labels', 'object', '-', 'picker, models, more, effort, thinking, thinkingDescription.'],
    ['classNames', 'object', '-', 'trigger, panel, option, optionLabel, description, badge, check, more, footer, effort, thinking.'],
    ...GLASS_PROPS,
  ],
};

/* ---------- Conversation pieces (step 1) ---------- */

export const CHAT_COMPOSER_ENTRY = {
  slug: 'glass-chat-composer',
  name: 'Glass Chat Composer',
  tagline: 'The message box of an AI chat. It grows as you type, Enter sends and Shift+Enter adds a line, send turns into stop while a reply streams, and files come in from the + menu, the file picker, a drop or a paste.',
  Demo: ChatComposerDemo,
  defaults: glassValues({ size: 'md', maxRows: 8, submitOnEnter: true, addMenu: true, modelPicker: true, mic: true, footer: true, streaming: false, disabled: false, radius: 24 }),
  controls: [
    { key: 'size', label: 'Size', type: 'select', options: ['md', 'lg'] },
    { key: 'maxRows', label: 'Max rows', type: 'range', min: 2, max: 16, step: 1 },
    { key: 'submitOnEnter', label: 'Enter sends', type: 'toggle' },
    { key: 'addMenu', label: '+ menu', type: 'toggle' },
    { key: 'modelPicker', label: 'Model picker', type: 'toggle' },
    { key: 'mic', label: 'Mic button', type: 'toggle' },
    { key: 'footer', label: 'Disclaimer', type: 'toggle' },
    { key: 'streaming', label: 'Streaming (stop button)', type: 'toggle' },
    { key: 'disabled', label: 'Disabled', type: 'toggle' },
    { key: 'radius', label: 'Radius', type: 'range', min: 0, max: 32, step: 1, unit: 'px' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassChatComposer', 'GlassModelPicker') +
    "const [streaming, setStreaming] = useState(false);\n\n" +
    jsx(
      'GlassChatComposer',
      {
        onSubmit: { raw: '(text) => send(text)' },
        streaming: { raw: 'streaming' },
        onStop: { raw: 'cancel' },
        onFiles: { raw: '(files) => attach(files)' },
        addMenu: p.addMenu ? { raw: "[\n    { label: 'Add files or photos', onSelect: pickFiles },\n    { label: 'Add to project', items: projects },\n  ]" } : undefined,
        trailing: p.modelPicker ? { raw: '<GlassModelPicker models={models} value={model} onChange={setModel} />' } : undefined,
        footer: p.footer ? 'Aurora can make mistakes. Please double-check responses.' : undefined,
        size: p.size,
        maxRows: p.maxRows,
        submitOnEnter: p.submitOnEnter ? undefined : false,
        disabled: p.disabled || undefined,
        radius: p.radius,
        ...pickGlass(p),
      },
      null,
      { size: 'md', maxRows: 10, radius: 24 },
    ),
  props: [
    ['value / defaultValue / onChange', 'string', "''", 'The text, controlled or not.'],
    ['onSubmit', '(text, event) => void', '-', 'Enter or the send button. When uncontrolled, the box clears afterwards.'],
    ['streaming', 'boolean', 'false', 'A reply is coming: send becomes a stop button.'],
    ['onStop', '() => void', '-', 'The stop button.'],
    ['onFiles', '(files: File[]) => void', '-', 'Files picked, dropped on the box or pasted. Turns all three on.'],
    ['accept', 'string', '-', "File types for the picker, e.g. 'image/*,.pdf'."],
    ['addMenu', 'object[]', '-', 'GlassMenu items for the + button (submenus allowed). Without it, + opens the file picker.'],
    ['leading / trailing', 'ReactNode', '-', 'Controls after + / before send: a tools toggle, GlassModelPicker, a mic button.'],
    ['attachments', 'ReactNode', '-', 'Chips for the files being sent, above the text. Their presence also enables send.'],
    ['footer', 'ReactNode', '-', 'A line under the box, e.g. a disclaimer.'],
    ['canSubmit', 'boolean', 'text or attachments', 'Override when send is enabled.'],
    ['submitOnEnter', 'boolean', 'true', 'false: Enter adds a line and Cmd/Ctrl+Enter sends. Typing in Japanese, Chinese or Korean (IME) never sends early.'],
    ['minRows / maxRows', 'number', '1 / 10', 'The box grows between these, then scrolls.'],
    ['placeholder / disabled / autoFocus', '-', '-', 'As on a textarea.'],
    ['size', "'md' | 'lg'", "'md'", 'Text and button size.'],
    ['labels', 'object', '-', 'placeholder, input, send, stop, add, drop.'],
    ['classNames', 'object', '-', 'root, box, attachments, input, toolbar, add, send, footer, drop.'],
    ['ref', 'Ref<HTMLTextAreaElement>', '-', 'The textarea, e.g. to focus it.'],
    ...GLASS_PROPS,
  ],
};

export const MESSAGE_ENTRY = {
  slug: 'glass-message',
  name: 'Glass Message',
  tagline: 'One chat message. The user’s sits on the right in a bubble; the assistant’s reply sits on the left as Markdown, streaming in with a caret, with an optional thinking block before it and actions under it.',
  stageHeight: 'h-[640px]',
  Demo: MessageDemo,
  defaults: glassValues({ size: 'md', avatars: false, meta: false, thinking: true, assistantBubble: false, showActions: 'hover', smooth: true, radius: 20 }),
  controls: [
    { key: 'size', label: 'Size', type: 'select', options: ['sm', 'md', 'lg'] },
    { key: 'avatars', label: 'Avatars', type: 'toggle' },
    { key: 'meta', label: 'Name and time', type: 'toggle' },
    { key: 'thinking', label: 'Thinking block', type: 'toggle' },
    { key: 'assistantBubble', label: 'Bubble on the reply', type: 'toggle' },
    { key: 'showActions', label: 'Actions', type: 'select', options: ['hover', 'always'] },
    { key: 'smooth', label: 'Smooth streaming', type: 'toggle' },
    { key: 'radius', label: 'Bubble radius', type: 'range', min: 0, max: 32, step: 1, unit: 'px' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassMessage', 'GlassMessageActions', 'GlassThinkingBlock') +
    jsx('GlassMessage', { role: 'user', content: { raw: 'question' }, ...pickGlass(p) }) +
    '\n\n' +
    jsx(
      'GlassMessage',
      {
        role: 'assistant',
        content: { raw: 'reply' },
        streaming: { raw: 'streaming' },
        smooth: p.smooth,
        size: p.size,
        bubble: p.assistantBubble || undefined,
        showActions: p.showActions === 'hover' ? 'hover' : undefined,
        thinking: p.thinking ? { raw: '<GlassThinkingBlock duration={7}>{thoughts}</GlassThinkingBlock>' } : undefined,
        actions: { raw: '<GlassMessageActions copyText={reply} onRetry={retry} onFeedback={rate} />' },
        ...pickGlass(p),
      },
      null,
      { size: 'md' },
    ),
  props: [
    ['role', "'user' | 'assistant'", "'assistant'", 'Who wrote it (from is an alias). Sets the side, the bubble and Markdown defaults.'],
    ['content', 'string', '-', 'The text. Markdown for the assistant (and for the user with markdown).'],
    ['children', 'ReactNode', '-', 'Custom content instead of content.'],
    ['streaming', 'boolean', 'false', 'The reply is still arriving: caret at the end, actions hidden.'],
    ['smooth', 'boolean', 'false', 'Reveal at a steady pace instead of in network-sized jumps.'],
    ['markdown', 'boolean', 'assistant only', 'Render content as Markdown.'],
    ['avatar / name / time', 'ReactNode', '-', 'Optional avatar and a small line above the message.'],
    ['attachments', 'ReactNode', '-', 'Files or images above the text.'],
    ['thinking', 'ReactNode', '-', 'Shown before the reply, e.g. a GlassThinkingBlock.'],
    ['actions', 'ReactNode', '-', 'Under the message, e.g. a GlassMessageActions.'],
    ['showActions', "'hover' | 'always'", 'user hover, assistant always', 'When the actions show. On touch screens they always show.'],
    ['bubble', 'boolean', 'user only', 'Put the text in a bubble.'],
    ['maxWidth', 'number | string', "'80%' user", 'Bubble width limit.'],
    ['markdownProps', 'object', '-', 'Extra GlassMarkdown props: codeBlock, components…'],
    ['classNames', 'object', '-', 'root, avatar, meta, body, bubble, content, actions.'],
    ...GLASS_PROPS,
  ],
};

export const MESSAGE_ACTIONS_ENTRY = {
  slug: 'glass-message-actions',
  name: 'Glass Message Actions',
  tagline: 'The small buttons under a chat message: copy (with a ✓ for a moment), retry, edit, thumbs up or down, share, and your own. Each has a tooltip; only the ones you give a handler for show.',
  Demo: MessageActionsDemo,
  defaults: glassValues({ copy: true, retry: true, edit: false, thumbs: true, share: false, extra: false, tooltips: true, size: 'sm', thickness: 8, refraction: 30, shadow: 0.35 }),
  controls: [
    { key: 'copy', label: 'Copy', type: 'toggle' },
    { key: 'retry', label: 'Retry', type: 'toggle' },
    { key: 'edit', label: 'Edit', type: 'toggle' },
    { key: 'thumbs', label: 'Thumbs', type: 'toggle' },
    { key: 'share', label: 'Share', type: 'toggle' },
    { key: 'extra', label: 'Your own button', type: 'toggle' },
    { key: 'tooltips', label: 'Tooltips', type: 'toggle' },
    { key: 'size', label: 'Size', type: 'select', options: ['sm', 'md', 'lg'] },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassMessageActions') +
    jsx(
      'GlassMessageActions',
      {
        copyText: p.copy ? { raw: 'reply' } : undefined,
        onRetry: p.retry ? { raw: 'retry' } : undefined,
        onEdit: p.edit ? { raw: 'edit' } : undefined,
        feedback: p.thumbs ? { raw: 'feedback' } : undefined,
        onFeedback: p.thumbs ? { raw: 'setFeedback' } : undefined,
        onShare: p.share ? { raw: 'share' } : undefined,
        items: p.extra ? { raw: "[{ label: 'Read aloud', icon: <Volume2 />, onClick: speak }]" } : undefined,
        tooltips: p.tooltips ? undefined : false,
        size: p.size,
        ...pickGlass(p),
      },
      null,
      { size: 'sm', thickness: 8, refraction: 30, shadow: 0.35 },
    ),
  props: [
    ['copyText', 'string', '-', 'Text to copy; shows the copy button. It turns into ✓ “Copied” for a moment.'],
    ['onCopy', '(text) => void', '-', 'After a successful copy.'],
    ['onRetry / onEdit / onShare', '() => void', '-', 'Each shows its button.'],
    ['feedback / defaultFeedback / onFeedback', "'up' | 'down' | null", 'null', 'Thumbs, controlled or not. Once one is picked the other hides; pressing it again clears it.'],
    ['items', '{ key?, label, icon, onClick, active?, disabled? }[]', '[]', 'Your own buttons, after the built-in ones.'],
    ['order', 'string[]', "['copy','retry','edit','up','down','share']", 'Order of the built-in buttons.'],
    ['tooltips', 'boolean', 'true', 'Glass tooltip on each button.'],
    ['tooltipPlacement', "'top' | 'bottom'", "'bottom'", 'Where the tooltips open.'],
    ['size', "'sm' | 'md' | 'lg'", "'sm'", '28 / 32 / 36 px buttons.'],
    ['labels', 'object', '-', 'actions, copy, copied, retry, edit, good, bad, share.'],
    ...GLASS_PROPS,
  ],
};

export const MARKDOWN_ENTRY = {
  slug: 'glass-markdown',
  name: 'Glass Markdown',
  tagline: 'Renders the Markdown AI replies come in: headings, bold and italic, links, lists and task lists, tables, quotes, inline code and code blocks. No dependencies and no raw HTML; unsafe links are dropped. Works while the text is still streaming.',
  stageHeight: 'h-[600px]',
  Demo: MarkdownDemo,
  defaults: glassValues({ sample: 'everything', size: 'md', codeSurface: false, lineNumbers: false }),
  controls: [
    {
      key: 'sample',
      label: 'Sample',
      type: 'select',
      options: [
        { value: 'everything', label: 'Every element' },
        { value: 'answer', label: 'Travel plan' },
        { value: 'code', label: 'Code answer' },
      ],
    },
    { key: 'size', label: 'Size', type: 'select', options: ['sm', 'md', 'lg'] },
    { key: 'codeSurface', label: 'Code blocks on glass', type: 'toggle' },
    { key: 'lineNumbers', label: 'Line numbers', type: 'toggle' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassMarkdown') +
    jsx(
      'GlassMarkdown',
      {
        streaming: { raw: 'streaming' },
        size: p.size,
        codeBlock: p.codeSurface || p.lineNumbers ? { raw: `{ ${[p.codeSurface ? 'surface: true' : 'surface: false', p.lineNumbers && 'lineNumbers: true'].filter(Boolean).join(', ')} }` } : { raw: '{ surface: false }' },
        ...pickGlass(p),
      },
      '{reply}',
      { size: 'md' },
    ),
  props: [
    ['children / content', 'string', '-', 'The Markdown.'],
    ['streaming', 'boolean', 'false', 'Text is still arriving: caret at the end; an unfinished code fence still shows as code.'],
    ['size', "'sm' | 'md' | 'lg'", "'md'", '13 / 15 / 17 px base text.'],
    ['codeBlock', 'object', '-', 'Props for every GlassCodeBlock, e.g. { surface: false, lineNumbers: true, highlight }.'],
    ['components', 'object', '-', 'Replace parts: link, inlineCode, codeBlock, table, heading, blockquote; each a function of the default props.'],
    ['linkTarget', 'string', "'_blank'", 'Target for links that leave the page (they also get rel="noopener noreferrer").'],
    ['classNames', 'object', '-', 'root, heading, paragraph, link, inlineCode, list, quote, table, hr.'],
    ['parseMarkdown / markdownToText', 'functions', '-', 'Also exported: the parser (a plain tree) and a plain-text version for copy buttons.'],
    ...GLASS_PROPS,
  ],
};

export const CODE_BLOCK_ENTRY = {
  slug: 'glass-code-block',
  name: 'Glass Code Block',
  tagline: 'A block of code with the language or file name and a copy button, coloured by a small built-in highlighter (JS/TS, Python, Go, Rust, C-family, Java, shell, JSON, CSS, HTML, SQL, YAML, diff), or by Shiki or Prism if you pass your own.',
  Demo: CodeBlockDemo,
  // Code is content: a heavier frost and the 35% dim keep it legible over a bright photo.
  defaults: glassValues({ language: 'tsx', filename: false, lineNumbers: false, wrap: false, header: true, streaming: false, size: 'md', surface: true, radius: 14, blur: 14, dim: true }),
  controls: [
    { key: 'language', label: 'Language', type: 'select', options: ['tsx', 'python', 'bash', 'json', 'css', 'sql'] },
    { key: 'filename', label: 'File name', type: 'toggle' },
    { key: 'lineNumbers', label: 'Line numbers', type: 'toggle' },
    { key: 'wrap', label: 'Wrap long lines', type: 'toggle' },
    { key: 'header', label: 'Header', type: 'toggle' },
    { key: 'streaming', label: 'Streaming caret', type: 'toggle' },
    { key: 'size', label: 'Size', type: 'select', options: ['sm', 'md', 'lg'] },
    { key: 'surface', label: 'Own surface', type: 'toggle' },
    { key: 'radius', label: 'Radius', type: 'range', min: 0, max: 28, step: 1, unit: 'px' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassCodeBlock') +
    jsx(
      'GlassCodeBlock',
      {
        code: { raw: 'code' },
        language: p.language,
        filename: p.filename ? 'Counter.tsx' : undefined,
        lineNumbers: p.lineNumbers,
        wrap: p.wrap,
        header: p.header ? undefined : false,
        size: p.size,
        surface: p.surface ? undefined : false,
        radius: p.radius,
        ...pickGlass(p),
      },
      null,
      { size: 'md', radius: 14 },
    ),
  props: [
    ['code / children', 'string', '-', 'The code.'],
    ['language', 'string', '-', 'Fence label: tsx, python, bash, json, css, sql, go, rust… Unknown ones show as plain text.'],
    ['filename', 'ReactNode', '-', 'Shown instead of the language.'],
    ['highlight', '(code, language) => ReactNode', '-', 'Use your own highlighter (Shiki, Prism…) instead of the built-in one.'],
    ['lineNumbers', 'boolean', 'false', 'Numbers in a gutter.'],
    ['wrap', 'boolean', 'false', 'Wrap long lines instead of scrolling sideways.'],
    ['maxHeight', 'number | string', '-', 'Scroll inside after this height.'],
    ['header / copyButton', 'boolean', 'true', 'The top bar, and its copy button.'],
    ['onCopy', '(code) => void', '-', 'After a successful copy.'],
    ['actions', 'ReactNode', '-', 'More buttons in the header (run, download…).'],
    ['streaming', 'boolean', 'false', 'Still being written: caret at the end.'],
    ['size', "'sm' | 'md' | 'lg'", "'md'", '12 / 13 / 14 px code.'],
    ['surface', 'boolean', 'true', 'Its own glass surface; false = a tinted box (e.g. inside a solid message).'],
    ['Colours', 'CSS variables', '-', '--lg-code-bg, --lg-code-keyword, --lg-code-string, --lg-code-comment, --lg-code-function, --lg-code-number… (light and dark sets built in).'],
    ['labels', 'object', '-', 'copy, copied, copyCode, plain.'],
    ['classNames', 'object', '-', 'root, header, language, copy, pre, code, gutter.'],
    ...GLASS_PROPS,
  ],
};

export const THINKING_BLOCK_ENTRY = {
  slug: 'glass-thinking-block',
  name: 'Glass Thinking Block',
  tagline: 'The model’s reasoning folded into one line above the reply: a shimmering “Thinking…” with the latest step while it works, “Thought for 7s” when done. Press it to read the whole thought process.',
  Demo: ThinkingBlockDemo,
  defaults: glassValues({ active: true, duration: 7, summary: true, open: false, surface: false, size: 'md' }),
  controls: [
    { key: 'active', label: 'Still thinking', type: 'toggle' },
    { key: 'duration', label: 'Took (seconds)', type: 'range', min: 1, max: 180, step: 1, unit: 's' },
    { key: 'summary', label: 'Latest step', type: 'toggle' },
    { key: 'open', label: 'Open', type: 'toggle' },
    { key: 'surface', label: 'Own surface', type: 'toggle' },
    { key: 'size', label: 'Size', type: 'select', options: ['sm', 'md', 'lg'] },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassThinkingBlock') +
    jsx(
      'GlassThinkingBlock',
      {
        active: { raw: 'thinking' },
        duration: p.duration,
        summary: p.summary ? { raw: 'latestStep' } : undefined,
        defaultOpen: p.open,
        surface: p.surface,
        size: p.size,
        ...pickGlass(p),
      },
      '{thoughts}',
      { size: 'md', defaultOpen: false },
    ),
  props: [
    ['active', 'boolean', 'false', 'Still thinking: spinner and shimmering “Thinking…”.'],
    ['duration', 'number', '-', 'Seconds it took, for “Thought for 7s” (or “2 min”).'],
    ['summary', 'ReactNode', '-', 'Latest step, after the label.'],
    ['label', 'ReactNode', '-', 'Replace the label entirely.'],
    ['children', 'ReactNode', '-', 'The thought process. A string keeps its line breaks.'],
    ['open / defaultOpen / onOpenChange', 'boolean', 'false', 'Expanded, controlled or not.'],
    ['maxHeight', 'number | string', '320', 'The body scrolls after this.'],
    ['icon', 'ReactNode', 'clock / spinner', 'Replace the icon.'],
    ['surface', 'boolean', 'false', 'Its own glass surface.'],
    ['size', "'sm' | 'md' | 'lg'", "'md'", 'Text size.'],
    ['labels', 'object', '-', 'thinking, thought(seconds).'],
    ['classNames', 'object', '-', 'root, header, icon, label, summary, chevron, body.'],
    ...GLASS_PROPS,
  ],
};

export const STREAMING_TEXT_ENTRY = {
  slug: 'glass-streaming-text',
  name: 'Glass Streaming Text',
  tagline: 'Text that is still being written, as it arrives from a streaming API: a caret at the end, optional smoothing of uneven chunks into a steady typing pace, and Markdown as it comes in.',
  stageHeight: 'h-[520px]',
  Demo: StreamingTextDemo,
  defaults: glassValues({ smooth: true, speed: 60, chunk: 6, markdown: true, caret: true, size: 'md' }),
  controls: [
    { key: 'smooth', label: 'Smooth', type: 'toggle' },
    { key: 'speed', label: 'Smooth speed', type: 'range', min: 10, max: 300, step: 5, unit: '/s' },
    { key: 'chunk', label: 'Chunk size (demo)', type: 'range', min: 1, max: 40, step: 1 },
    { key: 'markdown', label: 'Markdown', type: 'toggle' },
    { key: 'caret', label: 'Caret', type: 'toggle' },
    { key: 'size', label: 'Size', type: 'select', options: ['sm', 'md', 'lg'] },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassStreamingText') +
    "// text grows as chunks arrive; streaming is true until the API says it's done\n" +
    jsx(
      'GlassStreamingText',
      {
        text: { raw: 'text' },
        streaming: { raw: 'streaming' },
        smooth: p.smooth,
        speed: p.smooth ? p.speed : undefined,
        markdown: p.markdown ? undefined : false,
        caret: p.caret ? undefined : false,
        size: p.size,
        ...pickGlass(p),
      },
      null,
      { speed: 60, size: 'md' },
    ),
  props: [
    ['text', 'string', "''", 'Everything received so far.'],
    ['streaming', 'boolean', 'false', 'More is coming.'],
    ['markdown', 'boolean', 'true', 'Render with GlassMarkdown, or as plain text.'],
    ['smooth', 'boolean', 'false', 'Reveal at a steady pace; catches up faster when far behind, finishes quickly when the stream ends. Off with Reduce Motion.'],
    ['speed', 'number', '60', 'Characters per second for smooth.'],
    ['caret', 'boolean', 'true', 'Caret while writing.'],
    ['size', "'sm' | 'md' | 'lg'", "'md'", 'Text size.'],
    ['markdownProps', 'object', '-', 'Extra GlassMarkdown props.'],
    ['useSmoothText(text, options)', 'hook', '-', 'Also exported: the smoothing on its own.'],
    ...GLASS_PROPS,
  ],
};

export const TYPING_INDICATOR_ENTRY = {
  slug: 'glass-typing-indicator',
  name: 'Glass Typing Indicator',
  tagline: 'Shows the assistant is working before the reply arrives: bouncing dots, a pulsing mark, or shimmering text like “Thinking…”. Announced to screen readers; still with Reduce Motion.',
  Demo: TypingIndicatorDemo,
  defaults: glassValues({ type: 'dots', label: '', bubble: true, size: 'md', radius: 18 }),
  controls: [
    { key: 'type', label: 'Type', type: 'select', options: ['dots', 'pulse', 'shimmer'] },
    { key: 'label', label: 'Label', type: 'text' },
    { key: 'bubble', label: 'Bubble', type: 'toggle' },
    { key: 'size', label: 'Size', type: 'select', options: ['sm', 'md', 'lg'] },
    { key: 'radius', label: 'Radius', type: 'range', min: 0, max: 28, step: 1, unit: 'px' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassTypingIndicator') +
    jsx('GlassTypingIndicator', { type: p.type, label: p.label || undefined, bubble: p.bubble, size: p.size, radius: p.bubble ? p.radius : undefined, ...pickGlass(p) }, null, { type: 'dots', size: 'md', radius: 18 }),
  props: [
    ['type', "'dots' | 'pulse' | 'shimmer'", "'dots'", 'The look.'],
    ['label', 'ReactNode', '-', 'Text beside the dots / pulse, or the shimmering text (default “Thinking…”).'],
    ['icon', 'ReactNode', 'sparkle', 'The mark for pulse, e.g. your logo.'],
    ['bubble', 'boolean', 'false', 'On a small glass bubble, like a message.'],
    ['size', "'sm' | 'md' | 'lg'", "'md'", 'Size.'],
    ['labels', 'object', '-', 'status (screen reader text), thinking.'],
    ...GLASS_PROPS,
  ],
};
