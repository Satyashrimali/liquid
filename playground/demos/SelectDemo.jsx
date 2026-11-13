import { GlassSelect } from '../../src';
import { pickColors, pickGlass } from '../data/glass';
import { Icon } from '../ui/Icon';

export const SELECT_OPTIONS = [
  { value: 'home', label: 'Home', icon: 'home', group: 'Pages', description: 'Your dashboard' },
  { value: 'library', label: 'Library', icon: 'library', group: 'Pages', description: 'Saved items' },
  { value: 'calendar', label: 'Calendar', icon: 'calendar', group: 'Pages', description: 'Events and reminders' },
  { value: 'photos', label: 'Photos', icon: 'photo', group: 'Media' },
  { value: 'videos', label: 'Videos', icon: 'video', group: 'Media' },
  { value: 'music', label: 'Music', icon: 'music', group: 'Media' },
  { value: 'settings', label: 'Settings', icon: 'settings', group: 'Other' },
  { value: 'archive', label: 'Archive', icon: 'doc', group: 'Other' },
];

export function SelectDemo({ p }) {
  return (
    <div style={{ width: p.width, maxWidth: '100%' }}>
      <GlassSelect
        {...pickGlass(p)}
        key={`${p.multiple}`}
        radius={p.radius}
        label={p.label || undefined}
        description={p.description || undefined}
        error={p.error || undefined}
        placeholder={p.placeholder || undefined}
        options={SELECT_OPTIONS.map((o) => ({
          value: o.value,
          label: o.label,
          icon: p.icons ? <Icon name={o.icon} /> : undefined,
          group: p.groups ? o.group : undefined,
          description: p.descriptions ? o.description : undefined,
          disabled: p.disableLast && o.value === 'archive',
          color: o.value === 'home' ? p.homeColor || undefined : undefined,
        }))}
        defaultValue={p.multiple ? ['home', 'photos'] : 'home'}
        multiple={p.multiple}
        searchable={p.searchable}
        clearable={p.clearable}
        labelPosition={p.labelPosition}
        size={p.size}
        disabled={p.disabled}
        maxHeight={p.maxHeight}
        colors={pickColors({ accent: p.accent, hover: p.hoverColor })}
        className="text-white"
      />
    </div>
  );
}
