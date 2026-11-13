import { useState } from 'react';
import { GlassButton, GlassCommandPalette, GlassKbd } from '../../src';
import { pickGlass } from '../data/glass';
import { SEARCH_SECTIONS } from '../data/workspaceSamples';
import { Icon } from '../ui/Icon';

export function CommandPaletteDemo({ p }) {
  const [picked, setPicked] = useState(null);
  const sections = SEARCH_SECTIONS.filter((s) => p.actions || s.title !== 'Actions').map((s) => ({
    ...s,
    title: p.groups ? s.title : undefined,
    items: s.items.map((it) => ({ ...it, icon: p.icons ? <Icon name={it.icon} /> : undefined, meta: p.meta ? it.meta : undefined })),
  }));

  return (
    <div className="flex flex-col items-center gap-3">
      <GlassCommandPalette
        {...pickGlass(p)}
        radius={p.radius}
        sections={sections}
        onSelect={(item) => setPicked(typeof item.label === 'string' ? item.label : item.value)}
        footer={p.footer}
        trigger={
          <GlassButton size="lg" className="text-white">
            <Icon name="search" size={18} /> Search chats <GlassKbd keys="mod+k" size="sm" className="ml-1 opacity-80" />
          </GlassButton>
        }
        className="text-white"
      />
      <p className="m-0 text-[13px] text-white/80 drop-shadow">{picked ? `Opened “${picked}”` : 'Press the button or ⌘K / Ctrl+K, type, use ↑ ↓ and Enter'}</p>
    </div>
  );
}
