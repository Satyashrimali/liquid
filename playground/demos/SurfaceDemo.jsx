import { GlassSurface } from '../../src';
import { pickGlass } from '../data/glass';
import { SURFACE_PRESETS } from '../data/presets';

export function SurfaceDemo({ p }) {
  const { Content } = SURFACE_PRESETS[p.preset];
  return (
    <GlassSurface {...pickGlass(p)} radius={p.radius} style={{ width: p.width, height: p.height, maxWidth: '100%' }}>
      {Content && <Content />}
    </GlassSurface>
  );
}
