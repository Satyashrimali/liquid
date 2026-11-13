import { NavbarDemo } from '../../demos/NavbarDemo';
import { PageDotsDemo } from '../../demos/PageDotsDemo';
import { ProductBarDemo } from '../../demos/ProductBarDemo';
import { SidebarDemo } from '../../demos/SidebarDemo';
import { imp, jsx } from '../../lib/codegen';
import { GLASS_PROPS, glassControls, glassValues, pickGlass } from '../glass';
import { sidebarColors } from '../sidebarColors';

export const PAGE_DOTS_ENTRY = {
  slug: 'glass-page-dots',
  name: 'Glass Page Dots',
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

const COLLAPSE = { auto: undefined, menu: true, inline: false };

export const NAVBAR_ENTRY = {
  slug: 'glass-navbar',
  name: 'Glass Navbar',
  tagline: 'Site and app navigation bar: brand, links and actions. When the bar itself gets narrow the links fold into a menu behind a toggle. Floating or a flush full-width bar, and it can stick to the top.',
  stageHeight: 'h-[520px]',
  Demo: NavbarDemo,
  defaults: glassValues({ brand: 'Aurora', align: 'start', appearance: 'floating', size: 'md', collapse: 'auto', icons: false, actions: true, maxWidth: 900, radius: 20, thickness: 16, refraction: 45 }),
  controls: [
    { key: 'brand', label: 'Brand', type: 'text' },
    { key: 'align', label: 'Links', type: 'select', options: ['start', 'center', 'end'] },
    { key: 'appearance', label: 'Appearance', type: 'select', options: ['floating', 'bar'] },
    { key: 'size', label: 'Size', type: 'select', options: ['sm', 'md', 'lg'] },
    {
      key: 'collapse',
      label: 'Links fold',
      type: 'select',
      options: [
        { value: 'auto', label: 'Automatic (below 720px)' },
        { value: 'menu', label: 'Always a menu' },
        { value: 'inline', label: 'Never' },
      ],
    },
    { key: 'icons', label: 'Link icons', type: 'toggle' },
    { key: 'actions', label: 'Actions', type: 'toggle' },
    { key: 'maxWidth', label: 'Max width', type: 'range', min: 320, max: 1100, step: 10, unit: 'px' },
    { key: 'radius', label: 'Radius', type: 'range', min: 0, max: 40, step: 1, unit: 'px' },
    ...glassControls(),
  ],
  onChange: (key, value, values) => ({ ...values, [key]: value, ...(key === 'appearance' ? { radius: value === 'bar' ? 0 : 20 } : {}) }),
  code: (p) =>
    imp('GlassNavbar', 'GlassButton') +
    jsx(
      'GlassNavbar',
      {
        sticky: true,
        brand: p.brand || undefined,
        brandHref: '/',
        links: { raw: "[\n    { label: 'Products', href: '/products', active: true },\n    { label: 'Pricing', href: '/pricing' },\n    { label: 'Docs', href: '/docs' },\n    { label: 'Blog', href: '/blog' },\n  ]" },
        actions: p.actions ? { raw: '<GlassButton size="sm" prominent>Sign up</GlassButton>' } : undefined,
        align: p.align,
        appearance: p.appearance,
        size: p.size,
        collapsed: COLLAPSE[p.collapse],
        maxWidth: p.maxWidth,
        radius: p.radius,
        ...pickGlass(p),
      },
      null,
      { align: 'start', appearance: 'floating', size: 'md', maxWidth: 1080, radius: p.appearance === 'bar' ? 0 : 20 },
    ),
  props: [
    ['brand / brandHref', 'ReactNode / string', '-', 'Logo and/or name; brandHref makes it a link.'],
    ['links', '{ label, href?, onClick?, active?, icon?, disabled?, color?, background?, activeColor?, activeBackground?, className?, style? }[]', '[]', 'Navigation links. active sets aria-current="page". color / background highlight one link; activeColor / activeBackground apply while it is active.'],
    ['colors', '{ background, text, hover, active, activeText, divider, border }', '-', 'The whole bar’s colours.'],
    ['actions', 'ReactNode', '-', 'Right-hand content that is always visible: buttons, avatar, search.'],
    ['menuFooter', 'ReactNode', '-', 'Bottom of the folded menu, e.g. full-width buttons.'],
    ['align', "'start' | 'center' | 'end'", "'start'", 'Where the links sit.'],
    ['appearance', "'floating' | 'bar'", "'floating'", 'Bar is full width with square corners; content is centred to maxWidth.'],
    ['collapsed', 'boolean', 'auto', 'Force the menu (true) or inline links (false). By default links fold when the bar is under 720px wide.'],
    ['menuOpen / defaultMenuOpen / onMenuOpenChange', 'boolean', 'false', 'Folded menu state, controlled or not. Closes on Escape, on a link click and on a press outside.'],
    ['linkAs', 'ElementType', "'a'", 'Use your router’s Link or NavLink: it receives to={href}.'],
    ['sticky / top', 'boolean / number', 'false / 12 or 0', 'Stick to the top while scrolling.'],
    ['maxWidth', 'number | string', '1080', 'Bar width (floating) or content width (bar).'],
    ['size', "'sm' | 'md' | 'lg'", "'md'", 'Height and text size.'],
    ['as', 'ElementType', "'header'", 'Root element.'],
    ['labels', 'object', 'NAVBAR_LABELS', 'nav, openMenu, closeMenu.'],
    ['classNames', 'object', '-', 'bar, inner, brand, links, link, actions, toggle, menu, menuLink, menuFooter.'],
    ...GLASS_PROPS,
  ],
};

export const SIDEBAR_ENTRY = {
  slug: 'glass-sidebar',
  name: 'Glass Sidebar',
  tagline: 'Vertical navigation for apps and dashboards: a header, grouped links with icons and badges, and a footer. Collapses to an icon-only rail.',
  stageHeight: 'h-[600px]',
  Demo: SidebarDemo,
  defaults: glassValues({
    collapsed: false, collapsible: true, titles: true, badges: true, footer: true, size: 'md', width: 260, fit: 'fixed', height: 500, radius: 24,
    background: '', activeColor: '', activeText: '', hoverColor: '', textColor: '', homeColor: '',
  }),
  controls: [
    { key: 'collapsed', label: 'Collapsed', type: 'toggle' },
    { key: 'collapsible', label: 'Collapse button', type: 'toggle' },
    { key: 'titles', label: 'Section titles', type: 'toggle' },
    { key: 'badges', label: 'Badges', type: 'toggle' },
    { key: 'footer', label: 'Footer', type: 'toggle' },
    { key: 'size', label: 'Row size', type: 'select', options: ['sm', 'md', 'lg'] },
    { key: 'width', label: 'Width', type: 'range', min: 200, max: 360, step: 1, unit: 'px' },
    {
      key: 'fit',
      label: 'Height',
      type: 'select',
      options: [
        { value: 'fixed', label: 'Fixed (px)' },
        { value: 'parent', label: 'Fill its parent (100%)' },
        { value: 'page', label: 'Whole page (100dvh, sticky)' },
      ],
    },
    { key: 'height', label: 'Fixed height', type: 'range', min: 240, max: 560, step: 1, unit: 'px' },
    { key: 'radius', label: 'Radius', type: 'range', min: 0, max: 40, step: 1, unit: 'px' },
    { key: 'background', label: 'Background', type: 'color' },
    { key: 'textColor', label: 'Text', type: 'color' },
    { key: 'activeColor', label: 'Selected highlight', type: 'color' },
    { key: 'activeText', label: 'Selected text', type: 'color' },
    { key: 'hoverColor', label: 'Hover highlight', type: 'color' },
    { key: 'homeColor', label: 'Highlight Home only', type: 'color' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassSidebar') +
    "import { Home, BarChart3, Users, Inbox, Settings } from 'lucide-react';\n\n" +
    "const [page, setPage] = useState('home');\n\n" +
    jsx(
      'GlassSidebar',
      {
        header: 'Aurora',
        sections: {
          raw: `[\n    {\n      ${p.titles ? "title: 'Workspace',\n      " : ''}items: [\n        { value: 'home', label: 'Home', icon: <Home />${p.homeColor ? `, background: '${p.homeColor}', color: '#fff'` : ''} },\n        { value: 'analytics', label: 'Analytics', icon: <BarChart3 /> },\n        { value: 'inbox', label: 'Inbox', icon: <Inbox />${p.badges ? ', badge: 12' : ''} },\n      ],\n    },\n    {\n      ${p.titles ? "title: 'Manage',\n      " : ''}items: [\n        { value: 'team', label: 'Team', icon: <Users /> },\n        { value: 'settings', label: 'Settings', icon: <Settings /> },\n      ],\n    },\n  ]`,
        },
        value: { raw: 'page' },
        onChange: { raw: 'setPage' },
        collapsible: p.collapsible,
        defaultCollapsed: p.collapsed,
        size: p.size,
        width: p.width,
        height: p.fit === 'fixed' ? p.height : p.fit === 'page' ? '100dvh' : undefined,
        sticky: p.fit === 'page' || undefined,
        radius: p.radius,
        colors: sidebarColors(p),
        ...pickGlass(p),
      },
      null,
      { collapsible: false, defaultCollapsed: false, size: 'md', width: 260, radius: 24 },
    ),
  props: [
    ['sections', '{ title?, items }[]', '-', 'Grouped items. Use items instead for one untitled group.'],
    ['items', '{ value?, label, icon?, href?, onClick?, badge?, active?, disabled?, color?, background?, activeColor?, activeBackground?, className?, style? }[]', '-', 'Links (href) or buttons. In the rail, labels become tooltips and accessible names.'],
    ['item.color / item.background', 'string', '-', 'Highlight one item all the time (e.g. only Home).'],
    ['item.activeColor / item.activeBackground', 'string', '-', 'That item’s own colours while it is selected.'],
    ['item.className / item.style', 'string / object', '-', 'Anything else, per item.'],
    ['colors', '{ background, text, muted, hover, active, activeText, divider, border }', '-', 'The whole sidebar’s colours: surface, text, hover and selected highlight, selected text, lines.'],
    ['height', 'number | string', "'100%'", 'Fills its parent by default. Use "100dvh" for the whole page, or any number / CSS length.'],
    ['sticky / top', 'boolean / number', 'false / 0', 'Stay in view while the page scrolls. Pair with height="100dvh".'],
    ['size', "'sm' | 'md' | 'lg'", "'md'", 'Row height, text and icon size.'],
    ['renderItem', '(item, { active, collapsed, index }) => ReactNode', '-', 'Replace a row’s inner content entirely.'],
    ['value / defaultValue / onChange', 'string', '-', 'Selected item’s value, controlled or not. An item’s own active flag wins (handy with a router).'],
    ['collapsed / defaultCollapsed / onCollapsedChange', 'boolean', 'false', 'Icon-only rail, controlled or not.'],
    ['collapsible', 'boolean', 'false', 'Show the built-in collapse button.'],
    ['header / footer', 'ReactNode | ({ collapsed }) => ReactNode', '-', 'Brand area and bottom area (e.g. the signed-in user).'],
    ['width / collapsedWidth', 'number | string', '260 / 68', 'Expanded and rail widths.'],
    ['linkAs', 'ElementType', "'a'", 'Use your router’s NavLink: it receives to={href}.'],
    ['as', 'ElementType', "'aside'", 'Root element.'],
    ['labels', 'object', 'SIDEBAR_LABELS', 'nav, collapse, expand.'],
    ['classNames', 'object', '-', 'header, toggle, nav, section, sectionTitle, list, item, icon, label, badge, footer.'],
    ...GLASS_PROPS,
  ],
};
