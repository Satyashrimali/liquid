import { useState } from 'react';
import { GlassBadge, GlassProjectCard } from '../../src';
import { pickGlass } from '../data/glass';
import { withIcons } from '../lib/withIcons';
import { PROJECTS_SAMPLE } from '../data/workspaceSamples';
import { Icon } from '../ui/Icon';

export function ProjectCardDemo({ p }) {
  const [projects, setProjects] = useState(PROJECTS_SAMPLE);
  const [log, setLog] = useState(null);

  const onAction = (project) => (item) => {
    if (item.value === 'star') setProjects((ps) => ps.map((x) => (x.id === project.id ? { ...x, starred: !x.starred } : x)));
    if (item.value === 'delete') setProjects((ps) => ps.filter((x) => x.id !== project.id));
    setLog(`${item.label}: ${project.title}`);
  };

  return (
    <div className="flex w-full max-w-[920px] flex-col items-center gap-4">
      <div className="grid w-full gap-4" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(min(260px, 100%), 1fr))' }}>
        {projects.map((proj) => (
          <GlassProjectCard
            key={proj.id}
            {...pickGlass(p)}
            radius={p.radius}
            title={proj.title}
            description={p.descriptions ? proj.description : undefined}
            updated={proj.updated}
            starred={proj.starred}
            icon={p.icons ? <Icon name="folder" /> : undefined}
            badge={p.badges ? <GlassBadge size="sm" appearance="soft" tone={proj.badge === 'Shared' ? 'info' : 'neutral'}>{proj.badge}</GlassBadge> : undefined}
            members={p.members ? proj.members.map((name) => ({ name })) : undefined}
            onClick={() => setLog(`Opened ${proj.title}`)}
            actions={withIcons([
              { value: 'star', label: proj.starred ? 'Unstar' : 'Star', icon: 'star' },
              { value: 'rename', label: 'Rename', icon: 'pencil' },
              { type: 'separator' },
              { value: 'delete', label: 'Delete', icon: 'trash', tone: 'negative' },
            ])}
            onAction={onAction(proj)}
            className="text-white"
          />
        ))}
      </div>
      <p className="m-0 text-[13px] text-white/80 drop-shadow">{log ?? 'Click a card to open it, or use its “…” menu'}</p>
    </div>
  );
}
