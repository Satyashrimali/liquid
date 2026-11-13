import { GlassNumberField } from '../../src';
import { pickColors, pickGlass } from '../data/glass';

export function NumberFieldDemo({ p }) {
  return (
    <div style={{ width: p.width, maxWidth: '100%' }}>
      <GlassNumberField
        {...pickGlass(p)}
        radius={p.radius}
        label={p.label || undefined}
        description={p.description || undefined}
        min={p.min}
        max={p.max}
        step={p.step}
        controls={p.controls}
        leading={p.prefix || undefined}
        trailing={p.suffix || undefined}
        size={p.size}
        disabled={p.disabled}
        defaultValue={2}
        colors={pickColors({ accent: p.accent })}
        className="text-white"
      />
    </div>
  );
}
