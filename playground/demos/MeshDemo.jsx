import { MeshBackground } from '../../src';
import { PALETTES } from '../data/palettes';
import { BackgroundContent } from './BackgroundContent';

export function MeshDemo({ p }) {
  return (
    <MeshBackground
      palette={PALETTES[p.palette]}
      base={p.base || undefined}
      intensity={p.intensity}
      softness={p.softness}
      scale={p.scale}
      interactive={p.interactive}
      blendMode={p.blendMode}
      speed={p.speed}
      grain={p.grain}
      className="absolute inset-0 grid place-items-center"
    >
      <BackgroundContent kind={p.content} />
    </MeshBackground>
  );
}
