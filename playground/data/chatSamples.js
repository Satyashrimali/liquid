/* Sample data for the AI chat component pages. Brand and model names are placeholders. */

export const SAMPLE_USER = { name: 'Maya Okafor', email: 'maya@aurora.app', plan: 'Pro plan' };

export const STARRED_CHATS = [
  { value: 'c1', title: 'Launch plan for the spring campaign', time: '2 days ago' },
  { value: 'c2', title: 'Weekly team update template', time: 'Oct 28' },
];

export const RECENT_CHATS = [
  { value: 'c3', title: 'Summarise the customer interviews', time: 'Just now' },
  { value: 'c4', title: 'Fix the date parsing bug in the importer', time: '1 hour ago' },
  { value: 'c5', title: 'Ideas for a five-minute team icebreaker', time: 'Yesterday' },
  { value: 'c6', title: 'Explain photosynthesis to a ten year old', time: 'Yesterday' },
  { value: 'c7', title: 'Draft a polite follow-up email', time: '3 days ago' },
  { value: 'c8', title: 'Compare three note-taking apps', time: '4 days ago' },
  { value: 'c9', title: 'Weekend hiking packing list', time: 'Last week' },
];

export const PROJECTS = ['Website redesign', 'Q4 planning', 'Research notes'];

/** "…" menu on a chat row. Icons are icon names, turned into <Icon> by the demos. */
export const CHAT_ACTIONS = (starred) => [
  { value: 'star', label: starred ? 'Unstar' : 'Star', icon: 'star' },
  { value: 'rename', label: 'Rename', icon: 'pencil' },
  { value: 'project', label: 'Add to project', icon: 'folder', items: PROJECTS.map((p) => ({ value: `project:${p}`, label: p, icon: 'folder' })) },
  { type: 'separator' },
  { value: 'delete', label: 'Delete', icon: 'trash', tone: 'negative' },
];

export const LANGUAGES = ['English', 'Español', 'Français', 'Deutsch', '日本語'];

/** Account menu at the bottom of the sidebar. */
export const ACCOUNT_MENU = (language) => [
  { value: 'settings', label: 'Settings', icon: 'settings', shortcut: '⇧⌘,' },
  { value: 'usage', label: 'Usage', icon: 'usage' },
  { value: 'language', label: 'Language', icon: 'globe', items: LANGUAGES.map((l) => ({ value: `lang:${l}`, label: l, checked: l === language })) },
  { value: 'help', label: 'Get help', icon: 'help' },
  { type: 'separator' },
  { value: 'upgrade', label: 'Upgrade plan', icon: 'upgrade' },
  { value: 'apps', label: 'Get apps and extensions', icon: 'download' },
  { value: 'gift', label: 'Gift a subscription', icon: 'gift' },
  {
    value: 'learn',
    label: 'Learn more',
    icon: 'info',
    items: [
      { value: 'about', label: 'About' },
      { value: 'tutorials', label: 'Tutorials' },
      { value: 'policy', label: 'Usage policy' },
      { value: 'privacy', label: 'Privacy policy' },
    ],
  },
  { type: 'separator' },
  { value: 'logout', label: 'Log out', icon: 'logout' },
];

export const MODELS = [
  { value: 'aurora-pro', label: 'Aurora Pro', description: 'Most capable, for complex and ambitious work' },
  { value: 'aurora', label: 'Aurora', description: 'Smart and fast, for everyday tasks', badge: 'New' },
  { value: 'aurora-flash', label: 'Aurora Flash', description: 'Fastest, for quick answers', effort: false },
];

export const MORE_MODELS = [
  { value: 'aurora-2-pro', label: 'Aurora 2 Pro', description: 'Previous generation', more: true },
  { value: 'aurora-2', label: 'Aurora 2', description: 'Previous generation', more: true },
];
