import { SilkBackground } from '../../src';
import { BackgroundContent } from './BackgroundContent';

export function SilkDemo({ p }) {
  const { content, palette, base, ...props } = p;
  return (
    <SilkBackground {...props} base={base || undefined} className="absolute inset-0 grid place-items-center">
      <BackgroundContent kind={content} />
    </SilkBackground>
  );
}
