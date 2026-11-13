import { useState } from 'react';
import { GlassButton, GlassNavbar } from '../../src';
import { pickGlass } from '../data/glass';
import { Icon } from '../ui/Icon';
import { LogoMark } from '../ui/LogoMark';

const LINKS = [
  { label: 'Products', icon: 'grid' },
  { label: 'Pricing', icon: 'tag' },
  { label: 'Docs', icon: 'doc' },
  { label: 'Blog', icon: 'chat' },
];
const COLLAPSE = { auto: undefined, menu: true, inline: false };

export function NavbarDemo({ p }) {
  const [current, setCurrent] = useState('Products');
  return (
    <div className="h-[400px] w-full">
      <GlassNavbar
        {...pickGlass(p)}
        radius={p.radius}
        brand={
          <>
            <LogoMark /> {p.brand}
          </>
        }
        links={LINKS.map((l) => ({
          label: l.label,
          icon: p.icons ? <Icon name={l.icon} /> : undefined,
          active: l.label === current,
          onClick: () => setCurrent(l.label),
        }))}
        actions={
          p.actions ? (
            <GlassButton size="sm" prominent thickness={10} refraction={35}>
              Sign up
            </GlassButton>
          ) : undefined
        }
        menuFooter={
          <GlassButton size="md" variant="clear" className="w-full text-white" thickness={10} refraction={35}>
            Log in
          </GlassButton>
        }
        align={p.align}
        appearance={p.appearance}
        size={p.size}
        collapsed={COLLAPSE[p.collapse]}
        maxWidth={p.maxWidth}
        className="text-white"
      />
    </div>
  );
}
