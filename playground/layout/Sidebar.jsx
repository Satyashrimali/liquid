import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router';
import { NAV } from '../data/nav';
import { CATEGORIES, categoryOf } from '../data/registry';
import { SidebarCategory } from './SidebarCategory';

const STORE = 'glassform-docs-open-categories';

/** The category of the page being viewed (a component page or a category page). */
function currentCategory(pathname) {
  const [, kind, slug] = pathname.split('/');
  if (kind === 'components') return categoryOf(slug)?.slug;
  if (kind === 'categories') return slug;
  return undefined;
}

function loadOpen() {
  try {
    return new Set(JSON.parse(localStorage.getItem(STORE) ?? '[]'));
  } catch {
    return new Set();
  }
}

/**
 * Docs navigation: the fixed pages, then one collapsed row per component
 * category. The category you are in opens by itself; others open with their
 * chevron, and stay as you left them (remembered in this browser).
 * NavLink sets aria-current="page" on the active link.
 */
export function Sidebar({ onNavigate }) {
  const { pathname } = useLocation();
  const current = currentCategory(pathname);
  const [open, setOpen] = useState(loadOpen);

  // Open the category of the page you navigate to.
  useEffect(() => {
    if (current) setOpen((s) => (s.has(current) ? s : new Set(s).add(current)));
  }, [current]);

  useEffect(() => {
    try {
      localStorage.setItem(STORE, JSON.stringify([...open]));
    } catch {
      /* private mode: just don't remember */
    }
  }, [open]);

  const toggle = (slug) =>
    setOpen((s) => {
      const next = new Set(s);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });

  const linkClass =
    'block rounded-lg px-3 py-1.5 text-[14px] text-zinc-400 transition hover:bg-white/[0.04] hover:text-white aria-[current=page]:bg-white/[0.07] aria-[current=page]:text-white';

  return (
    <nav aria-label="Docs" className="space-y-7">
      {NAV.map((group) => (
        <div key={group.title}>
          <p className="px-3 pb-2 text-[12px] font-medium text-zinc-500">{group.title}</p>
          <ul className="space-y-0.5">
            {group.items.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end onClick={onNavigate} className={linkClass}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      ))}

      <div>
        <div className="flex items-center justify-between px-3 pb-2">
          <p className="text-[12px] font-medium text-zinc-500">Components</p>
          {open.size > 0 && (
            <button type="button" onClick={() => setOpen(new Set())} className="text-[11.5px] text-zinc-600 transition hover:text-white">
              Collapse all
            </button>
          )}
        </div>
        <ul className="space-y-0.5">
          <li>
            <NavLink to="/categories" end onClick={onNavigate} className={linkClass}>
              All components
            </NavLink>
          </li>
          {CATEGORIES.map((cat) => (
            <SidebarCategory
              key={cat.slug}
              category={cat}
              open={open.has(cat.slug)}
              current={current === cat.slug}
              onToggle={() => toggle(cat.slug)}
              onNavigate={onNavigate}
            />
          ))}
        </ul>
      </div>
    </nav>
  );
}
