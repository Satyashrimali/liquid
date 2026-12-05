import { GlyphRainBackground } from '../../src';
import { PALETTES } from '../data/palettes';
import { BackgroundContent } from './BackgroundContent';

export function GlyphRainDemo({ p }) {
  const { content, palette, base, ...props } = p;
  return (
    <GlyphRainBackground {...props} palette={palette ? PALETTES[palette] : undefined} base={base || undefined} className="absolute inset-0 grid place-items-center">
      <BackgroundContent kind={content} />
    </GlyphRainBackground>
  );
}
