import { ParticlesBackground } from '../../src';
import { PALETTES } from '../data/palettes';
import { BackgroundContent } from './BackgroundContent';

export function ParticlesDemo({ p }) {
  return (
    <ParticlesBackground
      mode={p.mode}
      count={p.count}
      palette={PALETTES[p.palette]}
      particleSize={p.particleSize}
      speed={p.speed}
      links={p.links}
      linkDistance={p.linkDistance}
      pointer={p.pointer}
      base={p.base || undefined}
      className="absolute inset-0 grid place-items-center"
    >
      <BackgroundContent kind={p.content} />
    </ParticlesBackground>
  );
}
