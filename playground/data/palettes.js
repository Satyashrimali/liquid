/* Colour sets for the background pages' Palette control. */

export const PALETTES = {
  ether: ['#5227ff', '#ff9ffc', '#b19eef', '#22d3ee'],
  aurora: ['#34d399', '#22d3ee', '#818cf8', '#c084fc'],
  orb: ['#7c3aed', '#22d3ee', '#f472b6', '#60a5fa'],
  ember: ['#ff3d00', '#ff9100', '#ffd54f', '#d500f9'],
  terminal: ['#3dff8a', '#22c55e', '#86efac'],
  plasma: ['#ff2e88', '#7b2cff', '#00d4ff', '#ff8a00'],
  galaxy: ['#9ec5ff', '#c4a7ff', '#ffb8d9', '#fff2c7'],
  celebrate: ['#30d158', '#0a84ff', '#ffd60a', '#ff375f', '#bf5af2', '#64d2ff'],
  northern: ['#22d3ee', '#818cf8', '#c084fc', '#34d399'],
  vivid: ['#0a84ff', '#bf5af2', '#ff375f', '#ff9f0a', '#30d158'],
  sunset: ['#ff5e62', '#ff9966', '#ffcf5c', '#ff4d8d'],
  ocean: ['#0a84ff', '#06b6d4', '#38bdf8', '#6366f1'],
  candy: ['#f472b6', '#a78bfa', '#60a5fa', '#fbbf24'],
  forest: ['#34d399', '#10b981', '#a3e635', '#22d3ee'],
  mono: ['#ffffff', '#a1a1aa', '#e4e4e7', '#71717a'],
};

export const PALETTE_CONTROL = {
  key: 'palette',
  label: 'Palette',
  type: 'select',
  options: [
    { value: 'ether', label: 'Ether' },
    { value: 'aurora', label: 'Aurora' },
    { value: 'orb', label: 'Orb' },
    { value: 'ember', label: 'Ember' },
    { value: 'terminal', label: 'Terminal' },
    { value: 'plasma', label: 'Plasma' },
    { value: 'galaxy', label: 'Galaxy' },
    { value: 'celebrate', label: 'Celebrate' },
    { value: 'northern', label: 'Northern lights' },
    { value: 'vivid', label: 'Vivid' },
    { value: 'sunset', label: 'Sunset' },
    { value: 'ocean', label: 'Ocean' },
    { value: 'candy', label: 'Candy' },
    { value: 'forest', label: 'Forest' },
    { value: 'mono', label: 'Mono' },
  ],
};

/** Print a palette for the Code tab: `{ raw: "['#…', …]" }`. */
export const paletteCode = (id) => ({ raw: `[${PALETTES[id].map((c) => `'${c}'`).join(', ')}]` });

/** What to put over a background in its preview. */
export const CONTENT_CONTROL = {
  key: 'content',
  label: 'Content on top',
  type: 'select',
  options: [
    { value: 'hero', label: 'Hero with glass buttons' },
    { value: 'card', label: 'Glass card' },
    { value: 'none', label: 'Nothing' },
  ],
};
