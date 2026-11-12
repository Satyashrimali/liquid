import { COMPONENTS } from './registry';

/** Sidebar sections for components, in this order. Groups not listed here are added after them. */
export const GROUP_ORDER = ['Layout', 'Actions', 'Inputs', 'Navigation', 'Data Display', 'Media'];

const groups = [...new Set([...GROUP_ORDER, ...COMPONENTS.map((c) => c.group ?? 'Other')])];

/** Sidebar navigation. */
export const NAV = [
  {
    title: 'Get started',
    items: [
      { to: '/', label: 'Introduction' },
      { to: '/installation', label: 'Installation' },
      { to: '/guidelines', label: 'Design guidelines' },
    ],
  },
  ...groups
    .map((title) => ({
      title,
      items: COMPONENTS.filter((c) => (c.group ?? 'Other') === title).map((c) => ({ to: `/components/${c.slug}`, label: c.name })),
    }))
    .filter((g) => g.items.length > 0),
];
