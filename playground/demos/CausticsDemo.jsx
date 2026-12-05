import { CausticsBackground } from '../../src';
import { BackgroundContent } from './BackgroundContent';

export function CausticsDemo({ p }) {
  const { content, palette, base, ...props } = p;
  return (
    <CausticsBackground {...props} base={base || undefined} className="absolute inset-0 grid place-items-center">
      <BackgroundContent kind={content} />
    </CausticsBackground>
  );
}
