import { createElement } from 'react';
import { Icon } from '../ui/Icon';

/** Turn `icon: 'name'` in mega-menu data ({ columns: [{ items }] }) into <Icon> elements; `icons: false` drops them, `descriptions: false` too. */
export function withMenuIcons(menu, { icons = true, descriptions = true } = {}) {
  return {
    ...menu,
    columns: menu.columns.map((col) => ({
      ...col,
      items: col.items.map((it) => ({
        ...it,
        icon: icons && typeof it.icon === 'string' ? createElement(Icon, { name: it.icon }) : undefined,
        description: descriptions ? it.description : undefined,
      })),
    })),
  };
}
