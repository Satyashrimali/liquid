import { Link, NavLink, useLocation } from 'react-router';
import { Icon } from '../ui/Icon';
import { LogoMark } from '../ui/LogoMark';

const linkClass = (active) => `rounded-lg px-3 py-1.5 transition hover:text-white ${active ? 'text-white' : ''}`;

/** Top bar: mobile menu button, logo, main links. */
export function Header({ menuOpen, onToggleMenu }) {
  const { pathname } = useLocation();
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-black/80 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-[1400px] items-center gap-4 px-4 sm:px-6">
        <button
          type="button"
          className="-ml-1 grid size-9 place-items-center rounded-lg text-zinc-300 hover:bg-white/5 lg:hidden"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={onToggleMenu}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
        <Link to="/" className="flex items-center gap-2.5 font-semibold tracking-tight text-white">
          <LogoMark />
          glassform
          <span className="rounded-md bg-white/[0.07] px-1.5 py-0.5 font-mono text-[11px] font-normal text-zinc-400">v0.0.1</span>
        </Link>
        <nav className="ml-4 hidden items-center gap-1 text-[14px] text-zinc-400 md:flex">
          <NavLink to="/installation" className={({ isActive }) => linkClass(isActive)}>
            Docs
          </NavLink>
          <NavLink to="/categories" className={() => linkClass(pathname.startsWith('/components') || pathname.startsWith('/categories'))}>
            Components
          </NavLink>
          <NavLink to="/guidelines" className={({ isActive }) => linkClass(isActive)}>
            Guidelines
          </NavLink>
        </nav>
        <code className="ml-auto hidden rounded-lg bg-white/[0.05] px-3 py-1.5 font-mono text-[12px] text-zinc-400 ring-1 ring-line sm:block">
          npm i glassform
        </code>
      </div>
    </header>
  );
}
