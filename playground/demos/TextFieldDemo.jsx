import { GlassTextField } from '../../src';
import { pickColors, pickGlass } from '../data/glass';
import { Icon } from '../ui/Icon';

export function TextFieldDemo({ p }) {
  return (
    <div style={{ width: p.width, maxWidth: '100%' }}>
      <GlassTextField
        {...pickGlass(p)}
        key={p.multiline}
        radius={p.radius}
        label={p.label || undefined}
        placeholder={p.placeholder}
        description={p.description || undefined}
        error={p.error || undefined}
        leading={p.icon ? <Icon name="search" /> : undefined}
        clearable={p.clearable}
        showCount={p.showCount}
        maxLength={p.showCount ? 80 : undefined}
        multiline={p.multiline}
        rows={3}
        autoGrow
        labelPosition={p.labelPosition}
        size={p.size}
        required={p.required}
        disabled={p.disabled}
        defaultValue="Aurora One"
        colors={pickColors({ accent: p.accent })}
        className="text-white"
      />
    </div>
  );
}
