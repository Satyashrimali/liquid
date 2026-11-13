import { NavLink } from 'react-router';
import { NAV } from '../data/nav';

/** Docs navigation. NavLink sets aria-current="page" on the active link. */
export function Sidebar({ onNavigate }) {
  return (
    <nav aria-label="Docs" className="space-y-7">
      {NAV.map((group) => (
        <div key={group.title}>
          <p className="flex items-baseline justify-between px-3 pb-2 text-[12px] font-medium text-zinc-500">
            {group.title}
            {group.count && <span className="font-mono text-[11px] text-zinc-600">{group.count}</span>}
          </p>
          <ul className="space-y-0.5">
            {group.items.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end
                  onClick={onNavigate}
                  className="block rounded-lg px-3 py-1.5 text-[14px] text-zinc-400 transition hover:bg-white/[0.04] hover:text-white aria-[current=page]:bg-white/[0.07] aria-[current=page]:text-white"
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
