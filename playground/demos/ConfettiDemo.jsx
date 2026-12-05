import { confetti, GlassButton } from '../../src';
import { PALETTES } from '../data/palettes';

const SHAPES = { mixed: ['square', 'strip', 'circle'], circles: ['circle'], stars: ['star'], strips: ['strip'] };

export function ConfettiDemo({ p }) {
  const options = { count: p.count, spread: p.spread, velocity: p.velocity, gravity: p.gravity, scalar: p.scalar, palette: PALETTES[p.palette], shapes: SHAPES[p.shapes] };
  return (
    <div className="flex flex-col items-center gap-5 text-white">
      <GlassButton size="lg" prominent onClick={(e) => confetti({ element: e.currentTarget, ...options })}>
        🎉 Celebrate
      </GlassButton>
      <div className="flex flex-wrap justify-center gap-2.5">
        <GlassButton className="text-white" onClick={() => confetti.cannons({ palette: options.palette, shapes: options.shapes, scalar: p.scalar })}>
          Side cannons
        </GlassButton>
        <GlassButton className="text-white" onClick={() => confetti.fireworks(2.5, { palette: options.palette, scalar: p.scalar })}>
          Fireworks
        </GlassButton>
        <GlassButton className="text-white" onClick={() => confetti({ ...options, origin: { x: 0.5, y: 0 }, angle: 270, spread: 160, velocity: 12, gravity: 0.5, duration: 5 })}>
          Rain from the top
        </GlassButton>
      </div>
    </div>
  );
}
