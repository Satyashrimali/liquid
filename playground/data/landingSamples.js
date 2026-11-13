/* Sample content for the landing-page components (navbar menus, pricing, footer). Icons are icon names. */

export const PRODUCT_MENU = {
  columns: [
    {
      title: 'Products',
      items: [
        { label: 'Aurora', description: 'Chat with your AI assistant', href: '#chat', icon: 'chat' },
        { label: 'Aurora Code', description: 'An assistant in your terminal', href: '#code', icon: 'code' },
        { label: 'Desktop app', description: 'For Mac and Windows', href: '#desktop', icon: 'download' },
      ],
    },
    {
      title: 'Capabilities',
      items: [
        { label: 'Artifacts', description: 'Docs, apps and charts beside the chat', href: '#artifacts', icon: 'grid' },
        { label: 'Projects', description: 'Keep files and chats together', href: '#projects', icon: 'folder' },
        { label: 'Memory', description: 'Context that carries over', href: '#memory', icon: 'sparkle', badge: 'New' },
      ],
    },
    {
      title: 'Models',
      items: [
        { label: 'Aurora Pro', href: '#pro', external: true },
        { label: 'Aurora', href: '#aurora', external: true },
        { label: 'Aurora Flash', href: '#flash', external: true },
      ],
    },
  ],
};

export const DEVELOPERS_MENU = {
  columns: [
    {
      title: 'Build',
      items: [
        { label: 'API platform', description: 'Build with Aurora models', href: '#api', icon: 'code' },
        { label: 'Documentation', href: '#docs', icon: 'doc', external: true },
      ],
    },
    {
      title: 'Learn',
      items: [
        { label: 'Tutorials', href: '#tutorials', icon: 'play' },
        { label: 'Community', href: '#community', icon: 'user' },
      ],
    },
  ],
};

export const PRICING_MENU = {
  columns: [
    {
      items: [
        { label: 'Individual plans', href: '#individual' },
        { label: 'Team and Enterprise', href: '#team' },
        { label: 'API pricing', href: '#api-pricing' },
      ],
    },
  ],
};

export const PLANS = {
  individual: [
    {
      name: 'Free',
      tagline: 'Try Aurora',
      icon: 'sun',
      price: '$0',
      priceNote: 'Free for everyone',
      cta: 'Get started',
      featuresTitle: null,
      features: ['Chat on web, desktop and mobile', 'Write, summarise and brainstorm', 'Upload files and images', { label: 'Projects', included: false }],
    },
    {
      name: 'Pro',
      tagline: 'For everyday work',
      icon: 'sparkle',
      price: '$17',
      period: '/ month',
      priceNote: 'Billed yearly ($204). $20 if billed monthly.',
      cta: 'Get Pro',
      ctaNote: 'No commitment · Cancel anytime',
      featuresTitle: 'Everything in Free, plus:',
      features: ['More usage than Free', 'Projects to organise chats and files', { label: 'Memory across chats', badge: 'New' }, 'Access to more models'],
    },
    {
      name: 'Max',
      tagline: 'For all-day work',
      icon: 'star',
      price: '$100',
      period: '/ month',
      priceNote: 'Billed monthly',
      cta: 'Get Max',
      ctaNote: 'No commitment · Cancel anytime',
      featuresTitle: 'Everything in Pro, plus:',
      features: ['5× more usage than Pro', 'Priority at busy times', 'Early access to new features'],
    },
  ],
  team: [
    {
      name: 'Team',
      tagline: 'For growing teams',
      icon: 'user',
      price: '$25',
      period: '/ seat / month',
      priceNote: 'Minimum 5 seats, billed yearly',
      cta: 'Start a team',
      featuresTitle: 'Everything in Pro, plus:',
      features: ['Central billing and admin', 'Shared projects', 'Single sign-on'],
    },
    {
      name: 'Enterprise',
      tagline: 'For the whole company',
      icon: 'grid',
      price: 'Custom',
      priceNote: 'Talk to us about volume pricing',
      cta: 'Contact sales',
      featuresTitle: 'Everything in Team, plus:',
      features: ['Audit logs and data controls', 'Larger context and limits', 'Dedicated support'],
    },
  ],
};

export const FOOTER_COLUMNS = [
  {
    groups: [
      { title: 'Products', links: [{ label: 'Aurora', href: '#' }, { label: 'Aurora Code', href: '#' }, { label: 'Desktop app', href: '#' }, { label: 'Pricing', href: '#' }] },
      { title: 'Capabilities', links: [{ label: 'Artifacts', href: '#' }, { label: 'Projects', href: '#' }, { label: 'Memory', href: '#', badge: 'New' }] },
    ],
  },
  {
    groups: [
      { title: 'Solutions', links: [{ label: 'Education', href: '#' }, { label: 'Customer support', href: '#' }, { label: 'Engineering', href: '#' }] },
      { title: 'Resources', links: [{ label: 'Blog', href: '#' }, { label: 'Tutorials', href: '#' }, { label: 'Community', href: '#' }] },
    ],
  },
  {
    groups: [
      { title: 'Developers', links: [{ label: 'API platform', href: '#' }, { label: 'Documentation', href: '#', external: true }, { label: 'Status', href: '#', external: true }] },
    ],
  },
  {
    groups: [
      { title: 'Company', links: [{ label: 'About', href: '#' }, { label: 'Careers', href: '#' }, { label: 'News', href: '#' }] },
      { title: 'Legal', links: [{ label: 'Privacy policy', href: '#' }, { label: 'Terms of service', href: '#' }, { label: 'Usage policy', href: '#' }] },
    ],
  },
];

export const SOCIAL = [
  { label: 'Blog', icon: 'doc', href: '#' },
  { label: 'Videos', icon: 'video', href: '#' },
  { label: 'Community', icon: 'chat', href: '#' },
  { label: 'Newsletter', icon: 'bell', href: '#' },
];

export const BREADCRUMB_TRAIL = [
  { label: 'Home', href: '#home', icon: 'home' },
  { label: 'Product', href: '#product' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Artifacts', href: '#artifacts' },
  { label: 'Templates' },
];
