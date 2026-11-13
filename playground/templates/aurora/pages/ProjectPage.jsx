import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { ConversationList, Dropzone, EmptyState, FileCard, GlassButton, TextField, toast } from '../../../../src';
import { Icon } from '../../../ui/Icon';
import { APP } from '../auroraData';
import { titleFor } from '../auroraReplies';
import { timeAgo, uid, useAurora } from '../auroraStore';
import { Composer } from '../chat/Composer';

/** One project: start a chat in it, its chats, its instructions and its files. */
export function ProjectPage() {
  const { projectId } = useParams();
  const { state, dispatch, send } = useAurora();
  const navigate = useNavigate();
  const project = state.projects.find((p) => p.id === projectId);
  const [draft, setDraft] = useState('');
  const [instructions, setInstructions] = useState(project?.instructions ?? '');

  if (!project)
    return (
      <div className="grid min-h-full place-items-center p-6">
        <EmptyState
          icon={<Icon name="folder" />}
          title="This project doesn’t exist"
          actions={
            <GlassButton prominent size="sm" as={Link} to={`${APP}/projects`}>
              All projects
            </GlassButton>
          }
          className="text-[#f5f4ef]"
        />
      </div>
    );

  const chats = state.chats
    .filter((c) => c.projectId === project.id)
    .sort((a, b) => b.updated - a.updated)
    .map((c) => ({ value: c.id, title: c.title, href: `${APP}/chat/${c.id}`, time: timeAgo(c.updated) }));

  const start = (text) => {
    const id = uid('c');
    dispatch({ type: 'newChat', id, title: titleFor(text), projectId: project.id });
    send(id, text);
    navigate(`${APP}/chat/${id}`);
  };

  return (
    <div className="mx-auto grid w-full max-w-[1100px] gap-8 px-4 py-6 sm:px-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="flex min-w-0 flex-col gap-6">
        <div>
          <h2 className="m-0 font-serif text-[30px] font-normal tracking-tight">{project.title}</h2>
          {project.description && <p className="mt-2 mb-0 text-[14px] leading-relaxed text-white/60">{project.description}</p>}
        </div>
        <Composer value={draft} onChange={setDraft} onSend={start} placeholder={`Start a chat in ${project.title}…`} footer={null} />
        <section className="flex flex-col gap-3">
          <h3 className="m-0 text-[13px] font-medium text-white/55">Chats in this project</h3>
          {chats.length ? (
            <ConversationList items={chats} linkAs={Link} showTime size="md" className="text-[#f5f4ef]" />
          ) : (
            <EmptyState size="sm" appearance="dashed" title="No chats yet" description="Start one above; it will use this project’s files and instructions." className="text-[#f5f4ef]" />
          )}
        </section>
      </div>

      <aside className="flex min-w-0 flex-col gap-6">
        <section className="flex flex-col gap-3 rounded-[20px] bg-[#1f1e1d] p-4 ring-1 ring-white/[0.06]">
          <h3 className="m-0 text-[14px] font-semibold">Instructions</h3>
          <TextField
            multiline
            rows={4}
            value={instructions}
            onChange={setInstructions}
            onBlur={() => {
              if (instructions !== project.instructions) {
                dispatch({ type: 'updateProject', id: project.id, patch: { instructions } });
                toast.success('Instructions saved');
              }
            }}
            placeholder="How should Aurora work in this project? Tone, format, things to avoid…"
            aria-label="Project instructions"
          />
        </section>
        <section className="flex flex-col gap-3 rounded-[20px] bg-[#1f1e1d] p-4 ring-1 ring-white/[0.06]">
          <h3 className="m-0 text-[14px] font-semibold">Files</h3>
          <Dropzone
            size="sm"
            maxSize={30 * 1024 * 1024}
            title="Add files"
            description="PDF, docs, text, code · up to 30 MB"
            onFiles={(files) => {
              dispatch({ type: 'addFiles', id: project.id, files: files.map((f) => ({ name: f.name, size: f.size, type: f.type })) });
              toast.success(`Added ${files.length} file${files.length === 1 ? '' : 's'}`);
            }}
            className="text-[#f5f4ef]"
          />
          {project.files.map((f, i) => (
            <FileCard key={`${f.name}-${i}`} name={f.name} size={f.size} type={f.type} onRemove={() => dispatch({ type: 'removeFile', id: project.id, index: i })} className="w-full text-[#f5f4ef]" />
          ))}
        </section>
      </aside>
    </div>
  );
}
