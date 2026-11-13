import { useState } from 'react';
import { GlassAccountButton, GlassSurface } from '../../src';
import { ACCOUNT_MENU, SAMPLE_USER } from '../data/chatSamples';
import { pickGlass } from '../data/glass';
import { withIcons } from '../lib/withIcons';

export function AccountButtonDemo({ p }) {
  const [language, setLanguage] = useState('English');
  const [picked, setPicked] = useState(null);

  return (
    <div className="flex flex-col items-center gap-3">
      {/* The button lives at the bottom of a sidebar; this bar stands in for it. */}
      <GlassSurface radius={20} className="p-2 text-white" style={{ width: p.collapsed ? 'auto' : p.width }}>
        <GlassAccountButton
          {...pickGlass(p)}
          radius={p.radius}
          name={SAMPLE_USER.name}
          subtitle={p.subtitle === 'plan' ? SAMPLE_USER.plan : p.subtitle === 'email' ? SAMPLE_USER.email : undefined}
          avatar={p.status ? { status: 'online' } : undefined}
          menu={p.menu ? withIcons(ACCOUNT_MENU(language)) : undefined}
          menuHeader={p.menu && p.menuHeader ? SAMPLE_USER.email : undefined}
          onSelect={(item) => {
            if (item.value?.startsWith('lang:')) setLanguage(item.value.slice(5));
            setPicked(item.label);
          }}
          onClick={() => setPicked('Account')}
          placement={p.placement}
          collapsed={p.collapsed}
          size={p.size}
          className="text-white"
        />
      </GlassSurface>
      {picked && <p className="m-0 text-[13px] text-white/80 drop-shadow">Picked “{picked}”</p>}
    </div>
  );
}
