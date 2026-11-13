import { GlassCard, GlassRadioGroup } from '../../src';
import { pickColors, pickGlass } from '../data/glass';

const options = (p) => [
  { value: 'starter', label: 'Starter', description: p.descriptions ? 'For side projects. Free.' : undefined },
  { value: 'pro', label: 'Pro', description: p.descriptions ? 'For small teams. $12 a month.' : undefined, color: p.proColor || undefined },
  { value: 'scale', label: 'Scale', description: p.descriptions ? 'Unlimited seats and support.' : undefined, disabled: p.disableLast },
];

export function RadioGroupDemo({ p }) {
  const group = (
    <GlassRadioGroup
      {...pickGlass(p)}
      label={p.label || undefined}
      description={p.description || undefined}
      options={options(p)}
      defaultValue="pro"
      appearance={p.appearance}
      orientation={p.orientation}
      controlPosition={p.controlPosition}
      size={p.size}
      disabled={p.disabled}
      colors={pickColors({ accent: p.accent })}
      className="text-white"
    />
  );
  // Plain radios sit on a card; card radios are their own surfaces.
  return p.appearance === 'card' ? (
    <div style={{ width: p.width, maxWidth: '100%' }}>{group}</div>
  ) : (
    <GlassCard {...pickGlass(p)} style={{ width: p.width, maxWidth: '100%' }}>
      {group}
    </GlassCard>
  );
}
