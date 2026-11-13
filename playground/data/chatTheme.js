/**
 * Warm near-black greys for the AI chat demos and the default preview
 * background (a dark theme in the style of claude.com / claude.ai).
 */
export const CHAT_THEME = {
  page: '#262624', // main background
  black: '#141413', // deepest background
  sidebar: '#1f1e1d', // side columns, panels
  raised: '#30302e', // cards, inputs, menus on top of the page
  bubble: '#141413', // user message bubble
  text: '#f5f4ef', // off-white text
  muted: '#a6a39a',
  border: 'rgb(255 255 255 / 0.1)',
};

/** CSS variables that make solid (non-glass) glassform components use the theme. */
export const chatSolidVars = (surface = CHAT_THEME.sidebar) => ({
  '--lg-solid': surface,
  '--lg-solid-border': CHAT_THEME.border,
  color: CHAT_THEME.text,
});
