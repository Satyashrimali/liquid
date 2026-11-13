import { Link } from 'react-router';
import { LogoMark } from '../../ui/LogoMark';

export function HomeFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1100px] flex-col items-center justify-between gap-5 px-4 py-10 text-[13px] text-zinc-500 sm:flex-row sm:px-6">
        <div className="flex items-center gap-2.5 text-zinc-300">
          <LogoMark size={20} />
          <span className="font-semibold">glassform</span>
          <span>· MIT licensed</span>
        </div>
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          <Link to="/installation" className="hover:text-white">Docs</Link>
          <Link to="/components/glass-surface" className="hover:text-white">Components</Link>
          <Link to="/guidelines" className="hover:text-white">Guidelines</Link>
          <a href="https://www.npmjs.com/package/glassform" target="_blank" rel="noreferrer" className="hover:text-white">npm</a>
          <a href="https://github.com/Satyashrimali/liquid" target="_blank" rel="noreferrer" className="hover:text-white">GitHub</a>
        </nav>
      </div>
    </footer>
  );
}
