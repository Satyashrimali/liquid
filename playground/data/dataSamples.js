/* Sample content for the data-display pages. Icons are docs-site icon names. */

export const TEAM = ['Ava Chen', 'Liam Patel', 'Maya Okafor', 'Noah Silva', 'Zoe Novak', 'Ethan Kim', 'Isla Haddad', 'Kai Moreau', 'Lena Jensen', 'Omar Rossi'];

export const SETTINGS_ROWS = [
  { id: 'wifi', icon: 'wifi', color: '#0a84ff', title: 'Wi-Fi', subtitle: 'Connected', trailing: 'Home' },
  { id: 'bell', icon: 'bell', color: '#ff453a', title: 'Notifications', subtitle: 'Banners, sounds, badges', badge: '3' },
  { id: 'sun', icon: 'sun', color: '#5e5ce6', title: 'Display & Brightness', subtitle: 'Automatic' },
  { id: 'music', icon: 'music', color: '#ff375f', title: 'Sounds & Haptics', trailing: 'Ringtone' },
  { id: 'calendar', icon: 'calendar', color: '#ff9f0a', title: 'Calendar', subtitle: 'Week starts Monday' },
  { id: 'settings', icon: 'settings', color: '#8e8e93', title: 'General', subtitle: 'About, storage, updates' },
];

export const ORDER_DETAILS = [
  { label: 'Order', value: '#LQ-20931' },
  { label: 'Placed', value: 'Nov 4, 2026' },
  { label: 'Items', value: '3', hint: 'Glass lamp, 2 coasters' },
  { label: 'Shipping', value: 'Express', hint: 'Arrives Thu, Nov 6' },
  { label: 'Payment', value: 'Visa •••• 4242' },
  { label: 'Total', value: '$248.00', tone: 'var(--lg-positive)' },
];

export const ORDER_TIMELINE = [
  { id: 'placed', icon: 'check', title: 'Order placed', time: 'Nov 4 · 09:12', description: 'We’ve sent a confirmation to your email.', tone: 'positive' },
  { id: 'packed', icon: 'bag', title: 'Packed', time: 'Nov 4 · 14:40', description: 'Your items left our studio in Oslo.', tone: 'positive' },
  { id: 'transit', icon: 'map', title: 'In transit', time: 'Nov 5 · 07:05', description: 'Cleared customs in Copenhagen.', tone: 'accent' },
  { id: 'delivery', icon: 'home', title: 'Out for delivery', time: 'Expected Nov 6', pending: true },
];

export const FAQ = [
  { value: 'ship', title: 'How long does shipping take?', content: 'Express orders arrive in 1–2 business days, standard orders in 3–5. You get a tracking link as soon as your parcel leaves the studio.' },
  { value: 'returns', title: 'Can I return an item?', content: 'Yes — return anything within 30 days in its original packaging for a full refund. Return labels are free.' },
  { value: 'glass', title: 'Is the glass dishwasher safe?', content: 'Coasters and tumblers are. Lamps and vases should be wiped with a soft, dry cloth.' },
  { value: 'gift', title: 'Do you offer gift wrapping?', content: 'Add gift wrap at checkout. We include a handwritten card with your message.' },
];

export const TOP_PAGES = [
  { label: '/components/glass-table', value: 18240, icon: 'grid' },
  { label: '/components/glass-carousel', value: 12980, icon: 'photo' },
  { label: '/', value: 11205, icon: 'home' },
  { label: '/installation', value: 7340, icon: 'doc' },
  { label: '/components/glass-card', value: 5120, icon: 'library' },
  { label: '/guidelines', value: 2860, icon: 'eye' },
  { label: '/components/glass-switch', value: 1490, icon: 'settings' },
];
