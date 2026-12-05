import { DotFieldBackground } from '../../src';
import { PALETTES } from '../data/palettes';
import { BackgroundContent } from './BackgroundContent';

export function DotFieldDemo({ p }) {
  const { content, palette, base, ...props } = p;
  return (
    <DotFieldBackground {...props} palette={palette ? PALETTES[palette] : undefined} base={base || undefined} className="absolute inset-0 grid place-items-center">
      <BackgroundContent kind={content} />
    </DotFieldBackground>
  );
}
