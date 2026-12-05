import { RetroGridBackground } from '../../src';
import { BackgroundContent } from './BackgroundContent';

export function RetroGridDemo({ p }) {
  const { content, palette, base, ...props } = p;
  return (
    <RetroGridBackground {...props} base={base || undefined} className="absolute inset-0 grid place-items-center">
      <BackgroundContent kind={content} />
    </RetroGridBackground>
  );
}
