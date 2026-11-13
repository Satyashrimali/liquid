import { useState } from 'react';
import { GlassButton, GlassNavbar } from '../../src';
import { pickGlass } from '../data/glass';
import { DEVELOPERS_MENU, PRICING_MENU, PRODUCT_MENU } from '../data/landingSamples';
import { withMenuIcons } from '../lib/withMenuIcons';
import { Icon } from '../ui/Icon';
import { LogoMark } from '../ui/LogoMark';

export function MegaMenuDemo({ p }) {
  const [picked, setPicked] = useState(null);
  const opts = { icons: p.icons, descriptions: p.descriptions };
  // The demo links go nowhere: show what was picked instead of jumping.
  const intercept = (menu) => ({
    ...menu,
    columns: menu.columns.map((c) => ({ ...c, items: c.items.map((it) => ({ ...it, href: undefined, onClick: () => setPicked(it.label) })) })),
  });
  const footer = p.footer ? (
    <>
      <button type="button" onClick={() => setPicked('Import your chats')} className="cursor-pointer border-0 bg-transparent p-0 font-[inherit] text-inherit underline underline-offset-4 opacity-80 hover:opacity-100">
        Import your chats
      </button>
      <span className="ml-auto flex gap-2">
        <GlassButton size="sm" material="solid" onClick={() => setPicked('Download apps')}>
          Download apps <Icon name="download" size={14} />
        </GlassButton>
        <GlassButton size="sm" material="solid" onClick={() => setPicked('Log in')}>
          Log in
        </GlassButton>
      </span>
    </>
  ) : undefined;

  const links = [
    { label: 'Product', menu: { ...intercept(withMenuIcons(PRODUCT_MENU, opts)), footer } },
    { label: 'Developers', menu: intercept(withMenuIcons(DEVELOPERS_MENU, opts)) },
    { label: 'Pricing', menu: intercept(withMenuIcons(PRICING_MENU, opts)) },
    { label: 'Log in', onClick: () => setPicked('Log in') },
  ];

  return (
    <div className="flex w-full max-w-[1000px] flex-col items-center gap-4 self-start pt-6">
      <GlassNavbar
        {...pickGlass(p)}
        key={`${p.collapsed}`}
        radius={p.radius}
        appearance={p.appearance}
        collapsed={p.collapsed ? true : undefined}
        brand={
          <>
            <LogoMark /> Aurora
          </>
        }
        links={links}
        actions={
          <>
            <GlassButton size="sm" material="solid" className="lg-bar-links">
              Contact sales
            </GlassButton>
            <GlassButton size="sm" prominent>
              Try Aurora
            </GlassButton>
          </>
        }
        className="text-white"
      />
      <p className="m-0 text-[13px] text-white/80 drop-shadow">{picked ? `Picked “${picked}”` : p.collapsed ? 'Open ☰, then tap a + section' : 'Hover or click Product, Developers or Pricing'}</p>
    </div>
  );
}
