import { PageDotsDemo } from '../../demos/PageDotsDemo';
import { ProductBarDemo } from '../../demos/ProductBarDemo';
import { imp, jsx } from '../../lib/codegen';
import { GLASS_PROPS, glassControls, glassValues, pickGlass } from '../glass';

export const PAGE_DOTS_ENTRY = {
  slug: 'glass-page-dots',
  name: 'Glass Page Dots',
  group: 'Navigation',
  tagline: 'Page indicator: the current dot stretches into a pill and can fill up as an autoplay timer. Click a dot or use the arrow keys. With many pages only a window shows and the edge dots shrink.',
  Demo: PageDotsDemo,
  defaults: glassValues({ count: 7, maxDots: 7, dotSize: 8, activeWidth: 28, gap: 10, progress: true, interval: 4000, surface: false, thickness: 10, refraction: 40 }),
  controls: [
    { key: 'count', label: 'Pages', type: 'range', min: 2, max: 20, step: 1 },
    { key: 'maxDots', label: 'Max dots', type: 'range', min: 3, max: 15, step: 1 },
    { key: 'dotSize', label: 'Dot size', type: 'range', min: 4, max: 16, step: 1, unit: 'px' },
    { key: 'activeWidth', label: 'Active width', type: 'range', min: 4, max: 60, step: 1, unit: 'px' },
    { key: 'gap', label: 'Gap', type: 'range', min: 2, max: 24, step: 1, unit: 'px' },
    { key: 'progress', label: 'Autoplay progress', type: 'toggle' },
    { key: 'interval', label: 'Interval', type: 'range', min: 1000, max: 10000, step: 250, unit: 'ms' },
    { key: 'surface', label: 'Glass capsule', type: 'toggle' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassPageDots') +
    `const [page, setPage] = useState(0);\n\n` +
    jsx(
      'GlassPageDots',
      {
        count: p.count,
        value: { raw: 'page' },
        onChange: { raw: 'setPage' },
        maxDots: p.maxDots,
        dotSize: p.dotSize,
        activeWidth: p.activeWidth,
        gap: p.gap,
        progressDuration: p.progress ? p.interval : undefined,
        surface: p.surface,
        ...(p.surface ? pickGlass(p) : {}),
      },
      null,
      { maxDots: 7, dotSize: 8, activeWidth: 28, gap: 10, surface: false, thickness: 10, refraction: 40 },
    ),
  props: [
    ['count', 'number', '-', 'Number of pages.'],
    ['value / defaultValue / onChange', 'number', '0', 'Current page, 0-based.'],
    ['maxDots', 'number', '7', 'With more pages, show a sliding window and shrink the edge dots.'],
    ['dotSize', 'number', '8', 'Dot diameter in px.'],
    ['activeWidth', 'number', '28', 'Width of the current pill. Set it equal to dotSize for plain dots.'],
    ['gap', 'number', '10', 'Space between dots in px.'],
    ['progressDuration', 'number', '-', 'ms: fill the current pill over this time (autoplay timer).'],
    ['progressPaused', 'boolean', 'false', 'Pause the fill (e.g. while hovered).'],
    ['surface', 'boolean', 'false', 'Put the dots on a glass capsule. Glass settings apply to it.'],
    ['getLabel', '(n) => string', "'Page n'", 'Accessible name of each dot.'],
    ['classNames', 'object', '-', 'dot, activeDot, fill.'],
    ['CSS tokens', '--lg-dot, --lg-dot-hover, --lg-dot-active', 'currentColor mixes', 'Dot colours; follow the text colour by default.'],
    ...GLASS_PROPS,
  ],
};

export const PRODUCT_BAR_ENTRY = {
  slug: 'glass-product-bar',
  name: 'Glass Product Bar',
  group: 'Navigation',
  tagline: 'Floating glass bar for a product or section page: a title, optional links, and a secondary + primary action. Can stick to the top while the page scrolls.',
  Demo: ProductBarDemo,
  defaults: glassValues({ title: 'Aurora One', subtitle: 'From $799', links: true, secondary: 'Explore', primary: 'Buy', size: 'md', maxWidth: 860, radius: 20, thickness: 16, refraction: 45 }),
  controls: [
    { key: 'title', label: 'Title', type: 'text' },
    { key: 'subtitle', label: 'Subtitle', type: 'text' },
    { key: 'links', label: 'Links', type: 'toggle' },
    { key: 'secondary', label: 'Secondary action', type: 'text' },
    { key: 'primary', label: 'Primary action', type: 'text' },
    { key: 'size', label: 'Size', type: 'select', options: ['sm', 'md', 'lg'] },
    { key: 'maxWidth', label: 'Max width', type: 'range', min: 320, max: 1100, step: 10, unit: 'px' },
    { key: 'radius', label: 'Radius', type: 'range', min: 0, max: 40, step: 1, unit: 'px' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassProductBar') +
    jsx(
      'GlassProductBar',
      {
        sticky: true,
        title: p.title,
        subtitle: p.subtitle || undefined,
        links: p.links
          ? { raw: "[\n    { label: 'Overview', href: '/overview', active: true },\n    { label: 'Tech Specs', href: '/specs' },\n    { label: 'Compare', href: '/compare' },\n  ]" }
          : undefined,
        secondaryAction: p.secondary ? { raw: `{ label: '${p.secondary}', href: '/explore' }` } : undefined,
        primaryAction: p.primary ? { raw: `{ label: '${p.primary}', onClick: buy }` } : undefined,
        size: p.size,
        maxWidth: p.maxWidth,
        radius: p.radius,
        ...pickGlass(p),
      },
      null,
      { size: 'md', maxWidth: 980, radius: 20 },
    ),
  props: [
    ['title', 'ReactNode', '-', 'Product or section name.'],
    ['subtitle', 'ReactNode', '-', 'Small text after the title (price, tagline). Hidden below 480px.'],
    ['links', '{ label, href?, onClick?, active? }[]', '[]', 'In-page links. Hidden below 720px.'],
    ['linkAs', 'ElementType', "'a'", 'Use your router’s Link: it receives to={href}.'],
    ['secondaryAction / primaryAction', '{ label, href?, onClick? }', '-', 'Clear and tinted capsule buttons.'],
    ['actions', 'ReactNode', '-', 'Your own right-hand content instead of the two actions.'],
    ['sticky / top', 'boolean / number', 'false / 12', 'Stick to the top while scrolling.'],
    ['maxWidth', 'number | string', '980', 'Bar width; centred.'],
    ['size', "'sm' | 'md' | 'lg'", "'md'", 'Height and title size.'],
    ['as', 'ElementType', "'nav'", 'Root element.'],
    ['classNames', 'object', '-', 'title, subtitle, links, link, actions.'],
    ...GLASS_PROPS,
  ],
};
