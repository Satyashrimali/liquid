import { LightningBackground } from '../../src';
import { BackgroundContent } from './BackgroundContent';

export function LightningDemo({ p }) {
  const { content, palette, base, ...props } = p;
  return (
    <LightningBackground {...props} base={base || undefined} className="absolute inset-0 grid place-items-center">
      <BackgroundContent kind={content} />
    </LightningBackground>
  );
}
