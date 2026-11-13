import { GlassButton } from '../../src';
import { pickGlass } from '../data/glass';

// Pretend work for the stateful demo: 1.2 s, then succeed or fail.
const work = (fail) => new Promise((resolve, reject) => setTimeout(fail ? reject : resolve, 1200));

export function ButtonDemo({ p }) {
  return (
    <GlassButton
      {...pickGlass(p)}
      size={p.size}
      prominent={p.prominent}
      magnetic={p.magnetic ? p.strength : false}
      magneticRange={p.range}
      stateTint={p.stateTint}
      onClick={p.stateful ? () => work(p.fail) : undefined}
      className={p.prominent ? '' : 'text-white'}
    >
      {p.label}
    </GlassButton>
  );
}
