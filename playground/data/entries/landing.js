import { BreadcrumbDemo } from '../../demos/BreadcrumbDemo';
import { DividerDemo } from '../../demos/DividerDemo';
import { FooterDemo } from '../../demos/FooterDemo';
import { MegaMenuDemo } from '../../demos/MegaMenuDemo';
import { PricingCardDemo } from '../../demos/PricingCardDemo';
import { imp, jsx } from '../../lib/codegen';
import { GLASS_PROPS, glassControls, glassValues, pickGlass } from '../glass';

/* Landing and login pages (step 4). */

export const MEGA_MENU_ENTRY = {
  slug: 'glass-mega-menu',
  name: 'Glass Mega Menu',
  tagline: 'A large dropdown for site navigation: “Product ⌄” opens columns of links with headings, descriptions and icons, and a footer row. Give a Glass Navbar link a menu and it builds one; on phones it becomes an expanding section in the ☰ menu.',
  stageHeight: 'h-[640px]',
  Demo: MegaMenuDemo,
  defaults: glassValues({ icons: true, descriptions: true, footer: true, collapsed: false, appearance: 'floating', radius: 20 }),
  controls: [
    { key: 'icons', label: 'Icons', type: 'toggle' },
    { key: 'descriptions', label: 'Descriptions', type: 'toggle' },
    { key: 'footer', label: 'Footer row (Product)', type: 'toggle' },
    { key: 'collapsed', label: 'Phone menu (☰)', type: 'toggle' },
    { key: 'appearance', label: 'Navbar', type: 'select', options: ['floating', 'bar'] },
    { key: 'radius', label: 'Radius', type: 'range', min: 0, max: 32, step: 1, unit: 'px' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassNavbar', 'GlassButton') +
    `const product = {\n  columns: [\n    { title: 'Products', items: [\n      { label: 'Aurora', ${p.descriptions ? "description: 'Chat with your AI assistant', " : ''}href: '/chat'${p.icons ? ', icon: <MessageSquare />' : ''} },\n      { label: 'Desktop app', href: '/download' },\n    ] },\n    { title: 'Models', items: [{ label: 'Aurora Pro', href: '/models/pro', external: true }] },\n  ],\n${p.footer ? "  footer: <GlassButton size=\"sm\">Log in</GlassButton>,\n" : ''}};\n\n` +
    jsx(
      'GlassNavbar',
      {
        brand: 'Aurora',
        links: { raw: "[\n    { label: 'Product', menu: product },\n    { label: 'Pricing', href: '/pricing' },\n  ]" },
        actions: { raw: '<GlassButton size="sm" prominent>Try Aurora</GlassButton>' },
        appearance: p.appearance,
        collapsed: p.collapsed || undefined,
        radius: p.radius,
        ...pickGlass(p),
      },
      null,
      { appearance: 'floating', radius: 20 },
    ) +
    '\n\n// Or on its own:\n' +
    jsx('GlassMegaMenu', { label: 'Product', columns: { raw: 'product.columns' }, footer: { raw: 'product.footer' } }),
  props: [
    ['label', 'ReactNode', '-', 'The trigger text (“Product”).'],
    ['columns', '{ title?, items }[]', '[]', 'Item: { label, href?, onClick?, description?, icon?, badge?, external? }. external adds ↗ and opens in a new tab.'],
    ['footer', 'ReactNode', '-', 'A row under the columns (buttons, a link).'],
    ['open / defaultOpen / onOpenChange', 'boolean', 'false', 'Controlled or not.'],
    ['openOnHover', 'boolean', 'true', 'Open while a mouse rests on the trigger (with a short delay, and a grace period when moving to the panel). Touch and keyboard always use press.'],
    ['placement', 'string', "'bottom-start'", 'Where the panel opens; it stays inside the window.'],
    ['width', 'number | string', 'fits', 'Panel width.'],
    ['linkAs', 'ElementType', "'a'", 'For items with href, e.g. a router Link (gets `to`).'],
    ['onSelect', '(item, event) => void', '-', 'Any link picked.'],
    ['trigger', 'ReactElement', '-', 'Replace the default trigger button.'],
    ['GlassNavbar link.menu', '{ columns, footer?, width? }', '-', 'In a navbar: a mega menu in the bar, and an expanding + section in the folded phone menu.'],
    ['classNames', 'object', '-', 'trigger, panel, columns, column, columnTitle, item, itemIcon, itemLabel, itemDescription, footer.'],
    ...GLASS_PROPS,
  ],
};

export const PRICING_CARD_ENTRY = {
  slug: 'glass-pricing-card',
  name: 'Glass Pricing Card',
  tagline: 'One plan on a pricing page: icon, name, who it’s for, price and small print, the button, and a checklist of what’s included with “New” labels. Highlight the recommended plan with an accent edge and a badge.',
  stageHeight: 'h-[760px]',
  Demo: PricingCardDemo,
  // Cards are content: a heavier frost and the 35% dim keep the small print legible over a bright photo.
  defaults: glassValues({ icons: true, highlight: true, badge: true, ctaNote: true, size: 'md', radius: 24, blur: 16, dim: true }),
  controls: [
    { key: 'icons', label: 'Icons', type: 'toggle' },
    { key: 'highlight', label: 'Highlight the middle plan', type: 'toggle' },
    { key: 'badge', label: '“Most popular” badge', type: 'toggle' },
    { key: 'ctaNote', label: 'Note under the button', type: 'toggle' },
    { key: 'size', label: 'Size', type: 'select', options: ['sm', 'md', 'lg'] },
    { key: 'radius', label: 'Radius', type: 'range', min: 0, max: 40, step: 1, unit: 'px' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassPricingCard') +
    jsx(
      'GlassPricingCard',
      {
        name: 'Pro',
        tagline: 'For everyday work',
        icon: p.icons ? { raw: '<Sparkles />' } : undefined,
        price: '$17',
        period: '/ month',
        priceNote: 'Billed yearly ($204). $20 if billed monthly.',
        cta: { raw: "{ label: 'Get Pro', onClick: upgrade }" },
        ctaNote: p.ctaNote ? 'No commitment · Cancel anytime' : undefined,
        featuresTitle: 'Everything in Free, plus:',
        features: { raw: "[\n    'More usage than Free',\n    { label: 'Memory across chats', badge: 'New' },\n    { label: 'Priority at busy times', included: false },\n  ]" },
        highlighted: p.highlight || undefined,
        badge: p.highlight && p.badge ? 'Most popular' : undefined,
        size: p.size,
        radius: p.radius,
        ...pickGlass(p),
      },
      null,
      { size: 'md', radius: 24 },
    ),
  props: [
    ['name / tagline', 'ReactNode', '-', 'Plan name and who it’s for.'],
    ['icon', 'ReactNode', '-', 'Above the name.'],
    ['price / period / priceNote', 'ReactNode', '-', '“$17”, “/ month”, and the small print under them.'],
    ['cta', 'ReactNode | { label, onClick?, href?, prominent? }', '-', 'The button: any node, or props for a full-width GlassButton (prominent on the highlighted plan).'],
    ['ctaNote', 'ReactNode', '-', 'Under the button, e.g. “No commitment · Cancel anytime”.'],
    ['featuresTitle', 'ReactNode', '-', '“Everything in Free, plus:”'],
    ['features', '(string | { label, badge?, included?, description? })[]', '[]', 'The checklist. included: false shows a dash (and “Not included” to screen readers).'],
    ['highlighted', 'boolean', 'false', 'Accent edge and glow; the button turns prominent.'],
    ['badge', 'ReactNode', '-', 'On the top edge, e.g. “Most popular”.'],
    ['footer', 'ReactNode', '-', 'At the very bottom.'],
    ['size', "'sm' | 'md' | 'lg'", "'md'", 'Padding and type sizes.'],
    ['surface', 'boolean', 'true', 'Its own surface (glass, or plain with material="solid").'],
    ['classNames', 'object', '-', 'root, header, icon, name, tagline, price, priceNote, cta, ctaNote, features, featuresTitle, feature, badge, footer.'],
    ...GLASS_PROPS,
  ],
};

export const FOOTER_ENTRY = {
  slug: 'glass-footer',
  name: 'Glass Footer',
  tagline: 'The big footer of a marketing site: brand and a line of text (or a small form), link columns with headings, social links, a language picker and the fine print. Columns flow into as many as fit, so it works on phones without breakpoints.',
  stageHeight: 'h-[660px]',
  Demo: FooterDemo,
  defaults: glassValues({ columns: 4, description: true, brandExtra: true, social: true, language: true, surface: false, radius: 28 }),
  controls: [
    { key: 'columns', label: 'Columns', type: 'range', min: 1, max: 4, step: 1 },
    { key: 'description', label: 'Description', type: 'toggle' },
    { key: 'brandExtra', label: 'Small form under the brand', type: 'toggle' },
    { key: 'social', label: 'Social links', type: 'toggle' },
    { key: 'language', label: 'Language picker', type: 'toggle' },
    { key: 'surface', label: 'On glass', type: 'toggle' },
    { key: 'radius', label: 'Radius (glass)', type: 'range', min: 0, max: 40, step: 1, unit: 'px' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassFooter') +
    jsx(
      'GlassFooter',
      {
        brand: 'Aurora',
        description: p.description ? 'An AI assistant for everyday work.' : undefined,
        columns: { raw: "[\n    { groups: [\n      { title: 'Products', links: [{ label: 'Aurora', href: '/' }, { label: 'Pricing', href: '/pricing' }] },\n      { title: 'Capabilities', links: [{ label: 'Artifacts', href: '/artifacts' }] },\n    ] },\n    { title: 'Developers', links: [{ label: 'Docs', href: 'https://docs.example.com', external: true }] },\n  ]" },
        social: p.social ? { raw: "[{ label: 'Blog', icon: <Rss />, href: '/blog' }]" } : undefined,
        actions: p.language ? { raw: '<LanguagePicker />' } : undefined,
        legal: '© 2026 Aurora Labs, Inc.',
        surface: p.surface,
        radius: p.surface ? p.radius : undefined,
        ...(p.surface ? pickGlass(p) : {}),
      },
      null,
      { radius: 28 },
    ),
  props: [
    ['brand / description', 'ReactNode', '-', 'Logo or name, and a line under it.'],
    ['brandExtra', 'ReactNode', '-', 'More under the brand: a newsletter field, a mini chat box…'],
    ['columns', '({ title?, links } | { groups: { title?, links }[] })[]', '[]', 'Link columns; groups stack several titled lists in one column. Link: { label, href?, onClick?, external?, badge? }.'],
    ['social', '{ label, icon, href }[]', '[]', 'Icon links in the bottom row (label is the accessible name).'],
    ['actions', 'ReactNode', '-', 'Right side of the bottom row, e.g. a language picker.'],
    ['legal', 'ReactNode', '-', 'Fine print, e.g. © year and company.'],
    ['columnMinWidth', 'number', '150', 'Columns are at least this wide; they wrap onto more rows on narrow screens.'],
    ['maxWidth', 'number | string', '1200', 'Content width.'],
    ['surface', 'boolean', 'false', 'Put the footer on glass (default: transparent, on the page).'],
    ['linkAs', 'ElementType', "'a'", 'For links with href, e.g. a router Link (gets `to`).'],
    ['classNames', 'object', '-', 'root, inner, brand, columns, column, title, link, bottom, social, legal.'],
    ...GLASS_PROPS,
  ],
};

export const BREADCRUMB_ENTRY = {
  slug: 'glass-breadcrumb',
  name: 'Glass Breadcrumb',
  tagline: 'Where this page sits in the site: “Product / Capabilities / Artifacts”. Earlier pages are links, the last is the current page, and long trails fold their middle into “…”.',
  Demo: BreadcrumbDemo,
  defaults: { separator: 'slash', maxItems: 0, icons: true, size: 'md' },
  controls: [
    { key: 'separator', label: 'Separator', type: 'select', options: ['slash', 'chevron', 'custom'] },
    { key: 'maxItems', label: 'Fold after (0 = never)', type: 'range', min: 0, max: 5, step: 1 },
    { key: 'icons', label: 'Home icon', type: 'toggle' },
    { key: 'size', label: 'Size', type: 'select', options: ['sm', 'md', 'lg'] },
  ],
  code: (p) =>
    imp('GlassBreadcrumb') +
    jsx('GlassBreadcrumb', {
      items: { raw: "[\n    { label: 'Home', href: '/' },\n    { label: 'Product', href: '/product' },\n    { label: 'Artifacts' },\n  ]" },
      separator: p.separator === 'slash' ? undefined : p.separator === 'custom' ? '·' : p.separator,
      maxItems: p.maxItems || undefined,
      size: p.size === 'md' ? undefined : p.size,
    }),
  props: [
    ['items', '{ label, href?, onClick?, icon? }[]', '[]', 'From the top level down to the current page (the last item, marked aria-current="page").'],
    ['separator', "'slash' | 'chevron' | ReactNode", "'slash'", 'Between items (hidden from screen readers).'],
    ['maxItems', 'number', '-', 'Fold the middle into “…” when there are more; pressing it shows them.'],
    ['linkAs', 'ElementType', "'a'", 'For items with href, e.g. a router Link (gets `to`).'],
    ['size', "'sm' | 'md' | 'lg'", "'md'", '12 / 13 / 15 px.'],
    ['labels', 'object', '-', 'nav, more.'],
    ['classNames', 'object', '-', 'root, list, item, link, current, separator, more.'],
  ],
};

export const DIVIDER_ENTRY = {
  slug: 'glass-divider',
  name: 'Glass Divider',
  tagline: 'A thin line between things, with an optional label: “OR” between sign-in options on a login card, “Today” in a list. Horizontal or vertical.',
  Demo: DividerDemo,
  stageHeight: 'h-[640px]',
  defaults: { label: 'OR', labelPosition: 'center', lineStyle: 'solid', spacing: 4 },
  controls: [
    { key: 'label', label: 'Label', type: 'text' },
    { key: 'labelPosition', label: 'Label position', type: 'select', options: ['start', 'center', 'end'] },
    { key: 'lineStyle', label: 'Line', type: 'select', options: ['solid', 'dashed', 'dotted'] },
    { key: 'spacing', label: 'Spacing', type: 'range', min: 0, max: 24, step: 1, unit: 'px' },
  ],
  code: (p) =>
    imp('GlassDivider') +
    jsx('GlassDivider', {
      label: p.label || undefined,
      labelPosition: p.labelPosition === 'center' ? undefined : p.labelPosition,
      lineStyle: p.lineStyle === 'solid' ? undefined : p.lineStyle,
      spacing: p.spacing || undefined,
    }) +
    '\n' +
    jsx('GlassDivider', { orientation: 'vertical' }),
  props: [
    ['label', 'ReactNode', '-', 'Text in the line, e.g. “OR”.'],
    ['labelPosition', "'start' | 'center' | 'end'", "'center'", 'Where the label sits.'],
    ['orientation', "'horizontal' | 'vertical'", "'horizontal'", 'Vertical lines stretch to the height of their row.'],
    ['lineStyle', "'solid' | 'dashed' | 'dotted'", "'solid'", 'Line style.'],
    ['spacing', 'number | string', '-', 'Margin around the line.'],
    ['decorative', 'boolean', 'false', 'Hide it from screen readers (no separator role).'],
    ['colors', '{ divider, muted }', '-', 'Line and label colours.'],
    ['classNames', 'object', '-', 'root, line, label.'],
  ],
};
