import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button, EmptyState, GlassButton, GlassModal, ProjectCard, TextField, toast } from '../../../../src';
import { Icon } from '../../../ui/Icon';
import { APP } from '../auroraData';
import { timeAgo, uid, useAurora } from '../auroraStore';

/** All projects as cards, and a “New project” dialog. */
export function ProjectsPage() {
  const { state, dispatch } = useAurora();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const create = () => {
    if (!title.trim()) return;
    const id = uid('p');
    dispatch({ type: 'newProject', id, title: title.trim(), description: description.trim() });
    setOpen(false);
    setTitle('');
    setDescription('');
    navigate(`${APP}/projects/${id}`);
  };

  const projects = [...state.projects].sort((a, b) => Number(b.starred) - Number(a.starred) || b.updated - a.updated);

  return (
    <div className="mx-auto flex w-full max-w-[1000px] flex-col gap-6 px-4 py-6 sm:px-6">
      <div className="flex items-center justify-between gap-3">
        <p className="m-0 text-[14px] text-white/60">Projects keep chats, files and instructions together.</p>
        <GlassButton prominent size="sm" onClick={() => setOpen(true)}>
          <Icon name="plus" size={15} /> New project
        </GlassButton>
      </div>

      {projects.length ? (
        <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(min(280px, 100%), 1fr))' }}>
          {projects.map((p) => {
            const count = state.chats.filter((c) => c.projectId === p.id).length;
            return (
              <ProjectCard
                key={p.id}
                title={p.title}
                description={p.description || 'No description'}
                updated={`${count} chat${count === 1 ? '' : 's'} · ${p.files.length} file${p.files.length === 1 ? '' : 's'} · ${timeAgo(p.updated)}`}
                starred={p.starred}
                icon={<Icon name="folder" />}
                onClick={() => navigate(`${APP}/projects/${p.id}`)}
                actions={[
                  { value: 'star', label: p.starred ? 'Unstar' : 'Star', icon: <Icon name="star" /> },
                  { type: 'separator' },
                  { value: 'delete', label: 'Delete', icon: <Icon name="trash" />, tone: 'negative' },
                ]}
                onAction={(item) => {
                  if (item.value === 'star') dispatch({ type: 'starProject', id: p.id });
                  if (item.value === 'delete') {
                    dispatch({ type: 'deleteProject', id: p.id });
                    toast(`Deleted “${p.title}”`);
                  }
                }}
                className="text-[#f5f4ef]"
                style={{ '--lg-solid': '#30302e' }}
              />
            );
          })}
        </div>
      ) : (
        <EmptyState
          icon={<Icon name="folder" />}
          title="No projects yet"
          description="Create a project to keep related chats and files together."
          actions={
            <GlassButton prominent size="sm" onClick={() => setOpen(true)}>
              Create a project
            </GlassButton>
          }
          className="text-[#f5f4ef]"
        />
      )}

      <GlassModal
        open={open}
        onOpenChange={setOpen}
        title="New project"
        description="What are you working on?"
        size="sm"
        footer={({ close }) => (
          <>
            <Button onClick={close}>Cancel</Button>
            <GlassButton prominent onClick={create} disabled={!title.trim()}>
              Create project
            </GlassButton>
          </>
        )}
        className="text-[#f5f4ef]"
      >
        <form
          className="flex flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            create();
          }}
        >
          <TextField label="Name" value={title} onChange={setTitle} placeholder="e.g. Website redesign" autoFocus />
          <TextField label="Description (optional)" value={description} onChange={setDescription} multiline rows={3} placeholder="Goals, deadlines, anything that helps" />
        </form>
      </GlassModal>
    </div>
  );
}
