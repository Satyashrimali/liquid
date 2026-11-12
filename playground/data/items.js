/* Content for the tab bar and segmented demos. Icons are referenced by name (see iconPaths). */

// [value, label, site icon name, lucide-react name used in generated code]
export const ICON_SETS = {
  navigation: {
    label: 'Navigation',
    items: [
      ['home', 'Home', 'home', 'Home'],
      ['search', 'Search', 'search', 'Search'],
      ['saved', 'Saved', 'heart', 'Heart'],
      ['profile', 'Profile', 'user', 'User'],
      ['inbox', 'Inbox', 'chat', 'MessageSquare'],
      ['settings', 'Settings', 'settings', 'Settings'],
    ],
  },
  media: {
    label: 'Media',
    items: [
      ['listen', 'Listen', 'play', 'Play'],
      ['browse', 'Browse', 'grid', 'LayoutGrid'],
      ['radio', 'Radio', 'radio', 'Radio'],
      ['library', 'Library', 'library', 'Library'],
      ['videos', 'Videos', 'video', 'Video'],
      ['search', 'Search', 'search', 'Search'],
    ],
  },
  shop: {
    label: 'Shop',
    items: [
      ['shop', 'Shop', 'bag', 'ShoppingBag'],
      ['deals', 'Deals', 'tag', 'Tag'],
      ['cart', 'Cart', 'cart', 'ShoppingCart'],
      ['saved', 'Saved', 'heart', 'Heart'],
      ['stores', 'Stores', 'map', 'Map'],
      ['account', 'Account', 'user', 'User'],
    ],
  },
};

export const SEG_ICONS = [
  ['', '', 'calendar', 'Calendar'],
  ['', '', 'grid', 'LayoutGrid'],
  ['', '', 'photo', 'Image'],
  ['', '', 'video', 'Video'],
  ['', '', 'music', 'Music'],
  ['', '', 'doc', 'FileText'],
  ['', '', 'map', 'Map'],
  ['', '', 'chat', 'MessageSquare'],
  ['', '', 'heart', 'Heart'],
  ['', '', 'bag', 'ShoppingBag'],
];

/** Turn "Day, Week, Month" into items; icons are assigned by position. */
export function buildItems(labels, iconSet) {
  const seen = new Set();
  return labels
    .split(',')
    .map((l) => l.trim())
    .filter(Boolean)
    .map((label, i) => {
      let value = label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || `item-${i}`;
      while (seen.has(value)) value += `-${i}`;
      seen.add(value);
      const [, , icon, lucide] = iconSet[i % iconSet.length];
      return { value, label, icon, lucide };
    });
}
