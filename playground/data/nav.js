import { CATEGORIES } from './registry';

/** Sidebar navigation: the fixed pages, then one section per category in registry.js. */
export const NAV = [
  {
    title: 'Get started',
    items: [
      { to: '/', label: 'Introduction' },
      { to: '/installation', label: 'Installation' },
      { to: '/guidelines', label: 'Design guidelines' },
    ],
  },
  {
    title: 'Templates',
    items: [{ to: '/templates/aurora', label: 'Aurora: AI chat app' }],
  },
  ...CATEGORIES.map((c) => ({
    title: c.title,
    count: c.entries.length,
    items: c.entries.map((e) => ({ to: `/components/${e.slug}`, label: e.name })),
  })),
];
