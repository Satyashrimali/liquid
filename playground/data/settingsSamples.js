/* Sample data for the Settings component pages. Icons are icon names (see iconPaths.jsx). */

export const SETTINGS_SECTIONS = [
  {
    title: 'Settings',
    items: [
      { value: 'profile', label: 'Profile', icon: 'user', keywords: 'name avatar preferences work' },
      { value: 'appearance', label: 'Appearance', icon: 'sun', keywords: 'theme dark light mode font colour color' },
      { value: 'account', label: 'Account', icon: 'settings', keywords: 'log out delete email' },
      { value: 'privacy', label: 'Privacy', icon: 'eye', keywords: 'export data shared chats memory' },
      { value: 'billing', label: 'Billing', icon: 'tag', keywords: 'plan payment invoices card' },
      { value: 'usage', label: 'Usage', icon: 'usage', keywords: 'limits quota' },
    ],
  },
  {
    title: 'Customize',
    items: [
      { value: 'capabilities', label: 'Capabilities', icon: 'sparkle', keywords: 'memory search artifacts code' },
      { value: 'connectors', label: 'Connectors', icon: 'grid', keywords: 'integrations drive github calendar' },
      { value: 'shortcuts', label: 'Keyboard shortcuts', icon: 'code', keywords: 'keys hotkeys' },
    ],
  },
];

export const WORK_OPTIONS = ['Engineering', 'Design', 'Product management', 'Marketing', 'Research', 'Education', 'Something else'];

export const FONT_OPTIONS = [
  { value: 'default', label: 'Default' },
  { value: 'system', label: 'Match system' },
  { value: 'dyslexic', label: 'Dyslexia-friendly' },
];

export const CAPABILITIES = [
  { key: 'search', label: 'Search and reference chats', description: 'Let Aurora look through your past chats for relevant details.' },
  { key: 'memory', label: 'Memory from chat history', description: 'Remember context from your chats to make new ones more useful.' },
  { key: 'artifacts', label: 'Artifacts', description: 'Make documents, apps and diagrams in a panel next to the chat.' },
  { key: 'code', label: 'Code execution', description: 'Run code to analyse files and make charts.' },
];

export const CONNECTORS = [
  { key: 'drive', label: 'Cloud Drive', description: 'Search and read your documents', connected: true },
  { key: 'calendar', label: 'Calendar', description: 'Check availability and plan meetings', connected: false },
  { key: 'repo', label: 'Code repository', description: 'Read issues and pull requests', connected: false },
];

export const SHORTCUTS = [
  { label: 'New chat', keys: 'mod+shift+o' },
  { label: 'Search chats', keys: 'mod+k' },
  { label: 'Toggle sidebar', keys: 'mod+.' },
  { label: 'Open settings', keys: 'mod+shift+,' },
  { label: 'Stop the reply', keys: 'esc' },
];
