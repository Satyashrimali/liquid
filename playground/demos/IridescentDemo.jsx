import { IridescentBackground } from '../../src';
import { BackgroundContent } from './BackgroundContent';

export function IridescentDemo({ p }) {
  const { content, palette, base, ...props } = p;
  return (
    <IridescentBackground {...props} base={base || undefined} className="absolute inset-0 grid place-items-center">
      <BackgroundContent kind={content} />
    </IridescentBackground>
  );
}
