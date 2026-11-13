import { Button, GlassButton, GlassEmptyState } from '../../src';
import { pickGlass } from '../data/glass';
import { Icon } from '../ui/Icon';

const COPY = {
  projects: { icon: 'folder', title: 'No projects yet', description: 'Projects keep chats, files and instructions together, so Aurora has the context it needs.', action: 'Create a project' },
  search: { icon: 'search', title: 'No chats match “budget 2027”', description: 'Try other words, or search all projects.', action: 'Search all projects' },
  shared: { icon: 'share', title: 'Nothing shared yet', description: 'Chats you share with a link will appear here.', action: null },
};

export function EmptyStateDemo({ p }) {
  const c = COPY[p.preset] ?? COPY.projects;
  return (
    <div className="w-[520px] max-w-full">
      <GlassEmptyState
        {...pickGlass(p)}
        radius={p.radius}
        appearance={p.appearance}
        size={p.size}
        icon={p.icon ? <Icon name={c.icon} /> : undefined}
        title={c.title}
        description={c.description}
        actions={
          c.action ? (
            <>
              <GlassButton prominent size="sm">
                {c.action}
              </GlassButton>
              {p.preset === 'projects' && (
                <Button size="sm" material="glass">
                  Learn more
                </Button>
              )}
            </>
          ) : undefined
        }
        className="text-white"
      />
    </div>
  );
}
