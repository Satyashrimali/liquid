import { GlassButton } from '../../src';
import { pickGlass } from '../data/glass';

export function ButtonDemo({ p }) {
  return (
    <GlassButton {...pickGlass(p)} size={p.size} prominent={p.prominent} className={p.prominent ? '' : 'text-white'}>
      {p.label}
    </GlassButton>
  );
}
