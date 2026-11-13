// Renders every non-glass export on the server and checks it comes out solid with no lens filter,
// and that every component applies the `colors` prop.
import assert from 'node:assert';
import { createElement as h } from 'react';
import { renderToString } from 'react-dom/server';
const lib = await import('../dist/index.js'); // run `npm run build` first
const props = {
  Table: { columns: [{ key: 'a', header: 'A' }], data: [{ a: 1 }] },
  Segmented: { options: [{ value: 'a', label: 'A' }], value: 'a', onChange() {} },
  TabBar: { items: [{ value: 'a', label: 'A' }], value: 'a', onChange() {} },
  Navbar: { brand: 'X', links: [{ label: 'Home', href: '/' }], defaultMenuOpen: true },
  Sidebar: { items: [{ value: 'a', label: 'A' }] },
  PageDots: { count: 3, surface: true },
  ProductBar: { title: 'X', primaryAction: { label: 'Buy' } },
  Carousel: { items: [1, 2], renderItem: (i) => h('div', null, i) },
  OrbGroup: { items: [{ value: 'a', label: 'A', icon: 'x' }] },
  Avatar: { name: 'A B', appearance: 'glass' },
  AvatarGroup: { items: [{ name: 'A B' }], appearance: 'glass' },
  Accordion: { items: [{ value: 'a', title: 'A', content: 'x' }] },
  BarList: { items: [{ label: 'A', value: 1 }], surface: true },
  DescriptionList: { items: [{ label: 'A', value: 1 }], surface: true },
  Timeline: { items: [{ title: 'A' }], surface: true },
  Badge: { appearance: 'glass' },
  RadioGroup: { options: [{ value: 'a', label: 'A' }], appearance: 'card' },
  Progress: { value: 40, appearance: 'glass' },
  ProgressRing: { value: 40, surface: true },
  MediaCard: { media: h('div'), title: 'T', captionPosition: 'glass' },
  Select: { options: ['a', 'b'], defaultValue: 'a' },
  Modal: { title: 'T' },
  Popover: { trigger: h('button', null, 'open') },
  Menu: { trigger: h('button', null, 'open'), items: [{ label: 'A' }] },
  Tooltip: { content: 'tip' },
  Lightbox: { items: ['a.jpg', 'b.jpg'] },
};
const kids = (n) => (['Checkbox', 'TextField', 'NumberField', 'SearchField', 'Select', 'Toaster', 'Menu', 'Lightbox'].includes(n) ? undefined : 'x'); // native inputs take no children
const names = Object.keys(lib).filter((n) => lib['Glass' + n] && n !== 'Provider');
assert(names.length >= 28, `expected 28+ twins, got ${names.length}`);
const bare = [];
for (const n of names) {
  if (n === 'Checkbox') continue; // never had glass
  const html = renderToString(h(lib[n], props[n], kids(n)));
  if (!/class="[^"]*\bglass\b/.test(html)) bare.push(n); // nothing glass in this render (e.g. controls that appear after mount)
  assert(!/class="[^"]*\bglass\b[^"]*"(?![^>]*data-material="solid")/.test(html), `${n}: has a glass part that is not solid`);
  assert(!html.includes('<filter'), `${n}: renders a lens filter`);
}
// `colors` must reach every component, glass or not (it used to be easy to drop silently).
for (const n of names) {
  const html = renderToString(h(lib['Glass' + n], { ...props[n], colors: { accent: '#123456' } }, kids(n)));
  assert(html.includes('--lg-accent:#123456'), `Glass${n}: colors prop is not applied`);
  assert(!html.includes('colors='), `Glass${n}: colors leaked to the DOM`);
}
const glass = renderToString(h(lib.GlassButton, null, 'x'));
assert(!glass.includes('data-material'), 'GlassButton must stay glass');
assert(bare.length <= 2, `too many components rendered no surface to check: ${bare}`);
console.log(`ok: ${names.length} non-glass components render solid, and all apply colors:`, names.join(', '));
if (bare.length) console.log('no surface in the server render, not checked:', bare.join(', '));
