import { useState } from 'react';
import { GlassButton, GlassModelPicker, GlassShareDialog, toast } from '../../../../src';
import { Icon } from '../../../ui/Icon';
import { MODELS } from '../auroraData';
import { useAurora } from '../auroraStore';

const ICON_BUTTON = 'grid size-9 cursor-pointer place-items-center rounded-[10px] border-0 bg-transparent p-0 text-inherit opacity-75 transition hover:bg-white/10 hover:opacity-100';

/** Top bar of the main area: ☰ on phones, the page or chat title, model picker, share, panel toggle. */
export function AppHeader({ title, chat, narrow, onMenu, panel, onTogglePanel }) {
  const { state, dispatch } = useAurora();
  const [access, setAccess] = useState('private');
  const [url, setUrl] = useState(null);
  const s = state.settings;

  return (
    <div className="flex h-14 items-center gap-2 px-3">
      {narrow && (
        <button type="button" aria-label="Open sidebar" className={ICON_BUTTON} onClick={onMenu}>
          <Icon name="menu" size={20} />
        </button>
      )}
      <h1 className="m-0 min-w-0 flex-1 truncate text-[15px] font-medium">{title}</h1>
      {chat !== undefined && (
        <GlassModelPicker
          models={MODELS}
          value={s.model}
          onChange={(model) => dispatch({ type: 'setSettings', patch: { model } })}
          effort={s.effort}
          onEffortChange={(effort) => dispatch({ type: 'setSettings', patch: { effort } })}
          thinking={s.thinking}
          onThinkingChange={(thinking) => dispatch({ type: 'setSettings', patch: { thinking } })}
          className="text-[#f5f4ef]"
        />
      )}
      {chat && (
        <GlassShareDialog
          description={chat.title}
          access={access}
          onAccessChange={setAccess}
          url={url ?? undefined}
          onCreateLink={() =>
            new Promise((done) =>
              setTimeout(() => {
                setUrl(`https://aurora.example/share/${chat.id}`);
                done();
              }, 700),
            )
          }
          onCopy={() => toast.success('Link copied')}
          note="Messages you send after sharing aren’t added to the link."
          trigger={
            <GlassButton size="sm" material="solid" className="ml-1">
              <Icon name="share" size={15} /> <span className="hidden sm:inline">Share</span>
            </GlassButton>
          }
          className="text-[#f5f4ef]"
        />
      )}
      {panel && (
        <button type="button" aria-label="Show document" className={ICON_BUTTON} onClick={onTogglePanel}>
          <Icon name="sidebar" size={18} className="-scale-x-100" />
        </button>
      )}
    </div>
  );
}
