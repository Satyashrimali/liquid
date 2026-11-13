import { Link, useNavigate } from 'react-router';
import { GlassButton, GlassSurface } from '../../../src';
import { LogoMark } from '../../ui/LogoMark';

const LINKS = [
  { to: '/installation', label: 'Docs' },
  { to: '/components/glass-surface', label: 'Components' },
  { to: '/templates/aurora', label: 'Templates' },
  { to: '/guidelines', label: 'Guidelines' },
];

/** Floating glass navigation bar, as wide as the hero under it. */
export function HomeNav() {
  const navigate = useNavigate();
  return (
    <div className="sticky top-6 z-40 px-3 sm:px-6">
      <GlassSurface radius={9999} thickness={18} className="mx-auto flex h-16 max-w-[1320px] items-center gap-3 px-4 text-white sm:px-6">
        <Link to="/" className="flex items-center gap-2.5 text-[17px] font-semibold tracking-tight">
          <LogoMark />
          glassform
        </Link>
        <nav className="ml-6 hidden items-center gap-1 text-[14px] text-white/75 md:flex">
          {LINKS.map((l) => (
            <Link key={l.to} to={l.to} className="rounded-full px-3.5 py-2 transition hover:bg-white/10 hover:text-white">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <a
            href="https://www.npmjs.com/package/glassform"
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-full px-3.5 py-2 text-[14px] text-white/75 transition hover:bg-white/10 hover:text-white sm:block"
          >
            npm
          </a>
          <GlassButton size="sm" prominent onClick={() => navigate('/installation')}>
            Get started
          </GlassButton>
        </div>
      </GlassSurface>
    </div>
  );
}
