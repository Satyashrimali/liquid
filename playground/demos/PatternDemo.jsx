import { PatternBackground } from '../../src';
import { BackgroundContent } from './BackgroundContent';

export function PatternDemo({ p }) {
  return (
    <PatternBackground
      pattern={p.pattern}
      size={p.size}
      strokeWidth={p.strokeWidth}
      color={`rgba(255,255,255,${p.opacity})`}
      base={p.base || undefined}
      fade={p.fade}
      glow={p.glow ? `${p.glow}59` : undefined}
      drift={p.drift}
      spotlight={p.spotlight}
      speed={p.speed}
      className="absolute inset-0 grid place-items-center"
    >
      <BackgroundContent kind={p.content} />
    </PatternBackground>
  );
}
