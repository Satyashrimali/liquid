import { GlassCard, GlassCheckbox } from '../../src';

export function CheckboxDemo({ p }) {
  return (
    <GlassCard title="Notifications" subtitle="Choose what reaches you" style={{ width: 360, maxWidth: '100%' }}>
      <div className="flex flex-col gap-4">
        <GlassCheckbox
          key={`${p.indeterminate}`}
          size={p.size}
          label={p.label || undefined}
          description={p.description || undefined}
          indeterminate={p.indeterminate}
          disabled={p.disabled}
          defaultChecked
        />
        <GlassCheckbox size={p.size} label="Mentions" description="Someone @mentions you" />
        <GlassCheckbox size={p.size} label="Weekly digest" disabled={p.disabled} />
      </div>
    </GlassCard>
  );
}
