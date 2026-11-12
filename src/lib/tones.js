/* Named colour tones shared by badges, progress, timeline, bar lists…
   Any other string is used as a CSS colour, so `tone="#ff7ab6"` works too. */

export const TONES = {
  neutral: 'currentColor',
  accent: 'var(--lg-accent)',
  positive: 'var(--lg-positive)',
  negative: 'var(--lg-negative)',
  warning: 'var(--lg-warning)',
  info: 'var(--lg-info)',
};

export const TONE_NAMES = Object.keys(TONES);

/** CSS colour for a tone name or a raw colour. */
export const toneColor = (tone, fallback = 'neutral') => TONES[tone] ?? tone ?? TONES[fallback];

/** Translucent fill of a colour (badges, icon tiles). */
export const softFill = (color, pct = 16) => `color-mix(in srgb, ${color} ${pct}%, transparent)`;
