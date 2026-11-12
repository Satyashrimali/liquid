import { GlassSlider } from '../../src';
import { pickGlass } from '../data/glass';

export function SliderDemo({ p }) {
  return (
    <div style={{ width: p.width, maxWidth: '100%' }}>
      <GlassSlider {...pickGlass(p)} defaultValue={40} aria-label="Volume" />
    </div>
  );
}
