/**
 * Sidebar navigation: the fixed pages. The component categories come after
 * them (CATEGORIES in registry.js), each collapsed to one row that opens.
 */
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
];
