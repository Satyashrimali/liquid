import { LightRaysBackground } from '../../src';
import { BackgroundContent } from './BackgroundContent';

export function LightRaysDemo({ p }) {
  const { content, palette, base, ...props } = p;
  return (
    <LightRaysBackground {...props} base={base || undefined} className="absolute inset-0 grid place-items-center">
      <BackgroundContent kind={content} />
    </LightRaysBackground>
  );
}
