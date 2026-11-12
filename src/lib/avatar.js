/* Helpers for GlassAvatar. */

/** "Ava Chen" → "AC", "ava" → "A", "Mary-Jane O'Neil" → "MO". */
export function initialsOf(name = '', max = 2) {
  const words = String(name).trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return '';
  if (words.length === 1 || max === 1) return words[0][0].toUpperCase();
  return (words[0][0] + words[words.length - 1][0]).toUpperCase();
}

/** Stable hue (0–359) from any string, so the same name always gets the same colour. */
export function hueOf(str = '') {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h % 360;
}

/** Gradient background for an initials avatar. */
export const avatarGradient = (seed) => {
  const hue = hueOf(seed);
  return `linear-gradient(135deg, hsl(${hue} 80% 62%), hsl(${(hue + 40) % 360} 75% 46%))`;
};

export const STATUS_COLORS = {
  online: 'var(--lg-positive)',
  away: 'var(--lg-warning)',
  busy: 'var(--lg-negative)',
  offline: 'rgb(142 142 147)',
};
