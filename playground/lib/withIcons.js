import { createElement } from 'react';
import { Icon } from '../ui/Icon';

/** Turn `icon: 'name'` in (nested) menu item data into <Icon name="…" /> elements. */
export function withIcons(items) {
  return items.map((item) => ({
    ...item,
    icon: typeof item.icon === 'string' ? createElement(Icon, { name: item.icon }) : item.icon,
    items: item.items ? withIcons(item.items) : undefined,
  }));
}
