import { Link, useNavigate } from 'react-router';
import { GlassButton, GlassSurface } from '../../../src';
import { LogoMark } from '../../ui/LogoMark';

const LINKS = [
  { to: '/installation', label: 'Docs' },
  { to: '/components/glass-surface', label: 'Components' },
  { to: '/guidelines', label: 'Guidelines' },
];

/** Floating glass navigation bar. */
export function HomeNav() {
  const navigate = useNavigate();
  return (
    <div className="sticky top-3 z-40 px-3 sm:px-6">
      <GlassSurface radius={9999} thickness={18} className="mx-auto flex h-14 max-w-[1100px] items-center gap-3 px-4 text-white sm:px-5">
        <Link to="/" className="flex items-center gap-2.5 font-semibold tracking-tight">
          <LogoMark />
          glassform
        </Link>
        <nav className="ml-4 hidden items-center gap-1 text-[14px] text-white/75 md:flex">
          {LINKS.map((l) => (
            <Link key={l.to} to={l.to} className="rounded-full px-3 py-1.5 transition hover:bg-white/10 hover:text-white">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <a
            href="https://www.npmjs.com/package/glassform"
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-full px-3 py-1.5 text-[13px] text-white/75 transition hover:bg-white/10 hover:text-white sm:block"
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
