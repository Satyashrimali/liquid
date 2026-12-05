import { WavesBackground } from '../../src';
import { PALETTES } from '../data/palettes';
import { BackgroundContent } from './BackgroundContent';

export function WavesDemo({ p }) {
  return (
    <WavesBackground
      appearance={p.appearance}
      palette={PALETTES[p.palette]}
      lineCount={p.appearance === 'layers' ? p.layers : p.lineCount}
      amplitude={p.amplitude}
      wavelength={p.wavelength}
      position={p.position}
      spread={p.spread}
      strokeWidth={p.strokeWidth}
      opacity={p.opacity}
      speed={p.speed}
      base={p.base || undefined}
      className="absolute inset-0 grid place-items-center"
    >
      <BackgroundContent kind={p.content} />
    </WavesBackground>
  );
}
