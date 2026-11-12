import { useState } from 'react';
import { GlassIconOrb } from '../../src';
import { pickGlass } from '../data/glass';
import { Icon } from '../ui/Icon';

export function IconOrbDemo({ p }) {
  const [on, setOn] = useState(false);
  return (
    <GlassIconOrb
      {...pickGlass(p)}
      icon={<Icon name={p.icon} size="1em" strokeWidth={2} />}
      label={p.label || undefined}
      labelPosition={p.labelPosition}
      size={p.size === 'custom' ? p.px : p.size}
      prominent={p.prominent}
      active={p.toggle ? on : undefined}
      onClick={p.toggle ? () => setOn((v) => !v) : undefined}
      disabled={p.disabled}
      className="text-white"
      classNames={{ label: 'drop-shadow-[0_1px_3px_rgb(0_0_0/0.5)]' }}
    />
  );
}
