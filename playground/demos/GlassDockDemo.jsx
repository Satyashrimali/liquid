import { useState } from 'react';
import { GlassDock } from '../../src';
import { pickGlass } from '../data/glass';
import { Icon } from '../ui/Icon';

const APPS = [
  { id: 'home', label: 'Home', icon: 'home', background: 'linear-gradient(160deg, #5ac8fa, #0a84ff)' },
  { id: 'photos', label: 'Photos', icon: 'photo', background: 'conic-gradient(from 0deg, #ff375f, #ff9f0a, #ffd60a, #30d158, #64d2ff, #bf5af2, #ff375f)' },
  { id: 'music', label: 'Music', icon: 'music', background: 'linear-gradient(160deg, #ff6482, #ff2d55)' },
  { id: 'chat', label: 'Messages', icon: 'chat', background: 'linear-gradient(160deg, #5cf27a, #30d158)' },
  { id: 'calendar', label: 'Calendar', icon: 'calendar', background: 'linear-gradient(160deg, #ffffff, #e5e5ea)', dark: true },
  { id: 'map', label: 'Maps', icon: 'map', background: 'linear-gradient(160deg, #a2e5a6, #4cb6f4)' },
  { id: 'folder', label: 'Files', icon: 'folder', background: 'linear-gradient(160deg, #6ac4ff, #1f8cff)' },
  { id: 'settings', label: 'Settings', icon: 'settings', background: 'linear-gradient(160deg, #a1a1aa, #52525b)' },
];

export function GlassDockDemo({ p }) {
  const [open, setOpen] = useState(['home', 'music', 'chat']);
  const items = APPS.map((a) => ({
    id: a.id,
    label: a.label,
    background: a.background,
    active: open.includes(a.id),
    icon: <Icon name={a.icon} size={Math.round(p.size * 0.5)} className={a.dark ? 'text-[#ff3b30]' : 'text-white'} />,
    onClick: () => setOpen((o) => (o.includes(a.id) ? o : [...o, a.id])),
  }));
  return (
    <GlassDock items={items} size={p.size} magnification={p.magnification} distance={p.distance} gap={p.gap} showLabels={p.showLabels} className="mt-24 text-white" {...pickGlass(p)} />
  );
}
