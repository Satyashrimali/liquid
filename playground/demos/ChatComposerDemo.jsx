import { useEffect, useRef, useState } from 'react';
import { GlassBadge, GlassChatComposer, GlassModelPicker } from '../../src';
import { MODELS, PROJECTS } from '../data/chatSamples';
import { pickGlass } from '../data/glass';
import { withIcons } from '../lib/withIcons';
import { Icon } from '../ui/Icon';

export function ChatComposerDemo({ p }) {
  const [files, setFiles] = useState([]);
  const [sent, setSent] = useState(null);
  const [replying, setReplying] = useState(false);
  const [model, setModel] = useState('aurora-pro');
  const [web, setWeb] = useState(true);
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);

  const addMenu = withIcons([
    { label: 'Add files or photos', icon: 'photo', shortcut: '⌘U', onSelect: () => setFiles((f) => [...f, `photo-${f.length + 1}.jpg`]) },
    { label: 'Add to project', icon: 'folder', items: PROJECTS.map((x) => ({ label: x, icon: 'folder' })) },
    { type: 'separator' },
    { label: 'Web search', icon: 'globe', checked: web, keepOpen: true, onSelect: () => setWeb((v) => !v) },
  ]);

  return (
    <div className="flex w-[600px] max-w-full flex-col items-center gap-3">
      <GlassChatComposer
        {...pickGlass(p)}
        radius={p.radius}
        size={p.size}
        maxRows={p.maxRows}
        submitOnEnter={p.submitOnEnter}
        disabled={p.disabled}
        streaming={p.streaming || replying}
        onStop={() => {
          clearTimeout(timer.current);
          setReplying(false);
        }}
        onSubmit={(text) => {
          setSent(text.trim() || `${files.length} file(s)`);
          setFiles([]);
          setReplying(true);
          timer.current = setTimeout(() => setReplying(false), 2500);
        }}
        onFiles={(list) => setFiles((f) => [...f, ...list.map((x) => x.name)])}
        addMenu={p.addMenu ? addMenu : undefined}
        attachments={
          files.length
            ? files.map((f, i) => (
                <GlassBadge key={f + i} material="solid" appearance="soft" size="md" icon={<Icon name="doc" size={14} />} onRemove={() => setFiles((all) => all.filter((_, j) => j !== i))}>
                  {f}
                </GlassBadge>
              ))
            : undefined
        }
        trailing={
          <>
            {p.modelPicker && <GlassModelPicker {...pickGlass(p)} models={MODELS} value={model} onChange={setModel} className="text-white" />}
            {p.mic && (
              <button type="button" aria-label="Dictate" className="grid size-8 cursor-pointer place-items-center rounded-full border-0 bg-transparent text-inherit opacity-75 hover:bg-white/10 hover:opacity-100">
                <Icon name="radio" size={17} />
              </button>
            )}
          </>
        }
        footer={p.footer ? 'Aurora can make mistakes. Please double-check responses.' : undefined}
        className="text-white"
      />
      <p className="m-0 min-h-5 text-[13px] text-white/80 drop-shadow">{replying ? 'Replying… press stop to cancel' : sent ? `Sent: “${sent}”` : 'Type and press Enter, drop a file on the box, or use +'}</p>
    </div>
  );
}
