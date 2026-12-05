import { NavLink } from 'react-router';
import { Icon } from '../ui/Icon';

/**
 * One component category in the sidebar: its name links to the category page,
 * the chevron opens or closes the list of its components underneath.
 */
export function SidebarCategory({ category, open, current, onToggle, onNavigate }) {
  const listId = `nav-${category.slug}`;
  return (
    <li>
      <div className={`group flex items-center rounded-lg transition hover:bg-white/[0.04] ${current ? 'text-white' : 'text-zinc-400'}`}>
        <NavLink
          to={`/categories/${category.slug}`}
          end
          onClick={onNavigate}
          className="min-w-0 flex-1 truncate rounded-lg py-1.5 pl-3 text-[14px] transition hover:text-white aria-[current=page]:font-medium aria-[current=page]:text-white"
        >
          {category.title}
        </NavLink>
        <span className="font-mono text-[11px] text-zinc-600">{category.entries.length}</span>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={listId}
          aria-label={`${open ? 'Hide' : 'Show'} ${category.title} components`}
          className="mr-1 ml-1 grid size-7 shrink-0 place-items-center rounded-md text-zinc-500 transition hover:bg-white/[0.06] hover:text-white"
        >
          <Icon name="chevronDown" size={15} className={`transition-transform duration-200 ${open ? 'rotate-0' : '-rotate-90'}`} />
        </button>
      </div>
      {/* 0fr → 1fr rows: the list slides open to its own height */}
      <div className={`grid transition-[grid-template-rows] duration-250 ease-out ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <ul id={listId} className="min-h-0 overflow-hidden" inert={!open || undefined}>
          <li className="ml-4 space-y-0.5 border-l border-line py-1 pl-2">
            {category.entries.map((entry) => (
              <NavLink
                key={entry.slug}
                to={`/components/${entry.slug}`}
                end
                onClick={onNavigate}
                className="block rounded-md px-2.5 py-1 text-[13.5px] text-zinc-500 transition hover:bg-white/[0.04] hover:text-white aria-[current=page]:bg-white/[0.07] aria-[current=page]:text-white"
              >
                {entry.name}
              </NavLink>
            ))}
          </li>
        </ul>
      </div>
    </li>
  );
}
