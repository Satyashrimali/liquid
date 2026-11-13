import { ThemePreviewHalf } from './ThemePreviewHalf';

const LIGHT = { bg: '#f5f4ef', card: '#ffffff', text: '#1f1e1d', muted: '#8a877e', line: 'rgb(0 0 0 / 0.08)' };
const DARK = { bg: '#262624', card: '#30302e', text: '#f5f4ef', muted: '#a6a39a', line: 'rgb(255 255 255 / 0.1)' };

/** Mini picture of the message box in light, dark or "match system" (half and half), for theme pickers. */
export function ThemePreview({ mode }) {
  if (mode === 'light') return <ThemePreviewHalf t={LIGHT} text="Plan a weekend in the mountains." />;
  if (mode === 'dark') return <ThemePreviewHalf t={DARK} text="Write a poem about the night sky." />;
  return (
    <>
      <ThemePreviewHalf t={LIGHT} text="Summarise this article for me." />
      <ThemePreviewHalf t={DARK} text="Summarise this article for me." style={{ clipPath: 'inset(0 0 0 50%)' }} />
    </>
  );
}
