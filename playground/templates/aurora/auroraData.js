/*
 * Content for the Aurora template: an AI chat app built only from glassform.
 * “Aurora” is a placeholder brand. There is no AI behind it: replies come from
 * the sample answers in auroraReplies.js.
 */

export const BASE = '/templates/aurora';
export const APP = `${BASE}/app`;

export const ACCENT = '#7c8cff';

export const USER = { name: 'Maya Okafor', email: 'maya@aurora.app', plan: 'Pro plan' };

export const MODELS = [
  { value: 'aurora-pro', label: 'Aurora Pro', description: 'Most capable, for complex and ambitious work' },
  { value: 'aurora', label: 'Aurora', description: 'Smart and fast, for everyday tasks', badge: 'New' },
  { value: 'aurora-flash', label: 'Aurora Flash', description: 'Fastest, for quick answers', effort: false },
  { value: 'aurora-2-pro', label: 'Aurora 2 Pro', description: 'Previous generation', more: true },
];

export const SUGGESTIONS = [
  { label: 'Plan a trip', icon: 'map', prompt: 'Plan a relaxed three-day trip to Lisbon on a mid-range budget.' },
  { label: 'Write', icon: 'pencil', prompt: 'Write a polite follow-up email to a client who hasn’t replied in a week.' },
  { label: 'Code', icon: 'code', prompt: 'Fix my parseDate function: months come out one too high.' },
  { label: 'Compare', icon: 'list', prompt: 'Compare three note-taking apps in a table.' },
  { label: 'Make a doc', icon: 'doc', prompt: 'Make a document with a launch plan for our spring campaign.' },
];

const now = Date.now();
const H = 3_600_000;
const D = 24 * H;

export const SEED = {
  version: 1,
  signedIn: false,
  user: USER,
  settings: { theme: 'dark', font: 'default', model: 'aurora-pro', effort: 'high', thinking: false, caps: { search: true, memory: true, artifacts: true, code: false }, improve: false, language: 'English' },
  projects: [
    { id: 'p1', title: 'Website redesign', description: 'New landing page, pricing page and onboarding flow for the spring launch.', instructions: 'Write in a friendly, plain tone. Our brand colour is periwinkle.', starred: true, updated: now - 2 * H, files: [{ name: 'Brand guidelines.pdf', size: 2_480_000, type: 'application/pdf' }, { name: 'sitemap.md', size: 3_100 }] },
    { id: 'p2', title: 'Q4 planning', description: 'Goals, budget and hiring plan for the last quarter.', instructions: '', starred: false, updated: now - 1 * D, files: [{ name: 'budget.xlsx', size: 64_000 }] },
    { id: 'p3', title: 'Research notes', description: 'Interview transcripts and survey results from 40 customers.', instructions: 'Quote customers exactly; never invent quotes.', starred: false, updated: now - 4 * D, files: [{ name: 'Interviews.pdf', size: 5_200_000, type: 'application/pdf' }, { name: 'survey.csv', size: 84_000 }] },
  ],
  chats: [
    {
      id: 'c1',
      title: 'Launch plan for the spring campaign',
      starred: true,
      projectId: 'p1',
      updated: now - 2 * D,
      messages: [
        { id: 'm1', role: 'user', content: 'Can you turn our notes into a three-week launch plan?' },
        { id: 'm2', role: 'assistant', kind: 'doc', done: true },
      ],
    },
    {
      id: 'c2',
      title: 'Fix the date parsing bug in the importer',
      starred: false,
      projectId: null,
      updated: now - 1 * H,
      messages: [
        { id: 'm1', role: 'user', content: 'Fix my parseDate function: months come out one too high.' },
        { id: 'm2', role: 'assistant', kind: 'code', done: true },
      ],
    },
    {
      id: 'c3',
      title: 'Weekend hiking packing list',
      starred: false,
      projectId: null,
      updated: now - 6 * D,
      messages: [
        { id: 'm1', role: 'user', content: 'Give me a 5-item weekend hiking packing list.' },
        { id: 'm2', role: 'assistant', content: '1. **Water**: at least 2 litres, plus a filter\n2. **Navigation**: an offline map or paper map and compass\n3. **First aid kit**: blister care and a bandage\n4. **Layers**: a warm mid-layer and a rain jacket\n5. **Snacks**: nuts, fruit and something salty', done: true },
      ],
    },
  ],
};

/* ---------- Marketing pages ---------- */

export const NAV_MENUS = {
  product: {
    columns: [
      {
        title: 'Products',
        items: [
          { label: 'Aurora', description: 'Chat with your AI assistant', to: `${APP}`, icon: 'chat' },
          { label: 'Projects', description: 'Keep files and chats together', to: `${APP}/projects`, icon: 'folder' },
          { label: 'Desktop app', description: 'For Mac and Windows', icon: 'download' },
        ],
      },
      {
        title: 'Capabilities',
        items: [
          { label: 'Artifacts', description: 'Docs and apps beside the chat', icon: 'grid' },
          { label: 'Memory', description: 'Context that carries over', icon: 'sparkle', badge: 'New' },
          { label: 'Search', description: 'Find any chat with ⌘K', icon: 'search' },
        ],
      },
    ],
  },
  resources: {
    columns: [
      {
        items: [
          { label: 'Help centre', icon: 'help' },
          { label: 'Tutorials', icon: 'play' },
          { label: 'Built with glassform', description: 'The components behind this page', to: '/', icon: 'code' },
        ],
      },
    ],
  },
};

export const FEATURES = [
  { icon: 'chat', title: 'Think it through together', text: 'Ask anything, follow up, and steer the answer until it’s right.' },
  { icon: 'doc', title: 'Make real things', text: 'Documents, plans and code open beside the chat, ready to edit and share.' },
  { icon: 'folder', title: 'Keep your context', text: 'Projects hold your files and instructions, so every chat starts informed.' },
];

export const PLANS = [
  { name: 'Free', tagline: 'Try Aurora', icon: 'sun', price: '$0', priceNote: 'Free for everyone', cta: 'Get started', features: ['Chat on web and mobile', 'Write, summarise and brainstorm', 'Upload files and images', { label: 'Projects', included: false }] },
  { name: 'Pro', tagline: 'For everyday work', icon: 'sparkle', price: '$17', period: '/ month', priceNote: 'Billed yearly. $20 if billed monthly.', cta: 'Get Pro', ctaNote: 'Cancel anytime', featuresTitle: 'Everything in Free, plus:', features: ['More usage than Free', 'Projects', { label: 'Memory across chats', badge: 'New' }, 'More models'], highlighted: true },
  { name: 'Max', tagline: 'For all-day work', icon: 'star', price: '$100', period: '/ month', priceNote: 'Billed monthly', cta: 'Get Max', ctaNote: 'Cancel anytime', featuresTitle: 'Everything in Pro, plus:', features: ['5× more usage than Pro', 'Priority at busy times', 'Early access to new features'] },
];

export const FAQ = [
  { value: 'what', title: 'What is Aurora?', content: 'Aurora is a sample AI chat app. It shows how a full product can be built from glassform components: this page, the chat, projects and settings.' },
  { value: 'real', title: 'Is there a real AI behind it?', content: 'No. Replies are sample answers streamed in so you can see the experience. Connect your own model API to make it real.' },
  { value: 'data', title: 'Where are my chats saved?', content: 'Only in this browser (local storage). Nothing is sent to a server.' },
  { value: 'cost', title: 'How much does it cost?', content: 'The template is free and open source, like glassform.' },
];

export const FOOTER_COLUMNS = [
  { title: 'Product', links: [{ label: 'Aurora', to: APP }, { label: 'Projects', to: `${APP}/projects` }, { label: 'Pricing', href: '#pricing' }] },
  { title: 'Resources', links: [{ label: 'glassform docs', to: '/' }, { label: 'Components', to: '/components/glass-chat-composer' }] },
  { title: 'Company', links: [{ label: 'About' }, { label: 'Privacy' }, { label: 'Terms' }] },
];
