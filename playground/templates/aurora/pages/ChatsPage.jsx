import { useState } from 'react';
import { Link } from 'react-router';
import { ConversationList, EmptyState, GlassButton, SearchField } from '../../../../src';
import { Icon } from '../../../ui/Icon';
import { APP } from '../auroraData';
import { timeAgo, useAurora } from '../auroraStore';

/** All chats, newest first, with a search box. */
export function ChatsPage() {
  const { state, dispatch } = useAurora();
  const [q, setQ] = useState('');
  const query = q.trim().toLowerCase();
  const chats = [...state.chats]
    .sort((a, b) => b.updated - a.updated)
    .filter((c) => !query || c.title.toLowerCase().includes(query))
    .map((c) => ({
      value: c.id,
      title: c.title,
      href: `${APP}/chat/${c.id}`,
      time: timeAgo(c.updated),
      subtitle: c.projectId ? state.projects.find((p) => p.id === c.projectId)?.title : undefined,
      icon: <Icon name={c.starred ? 'star' : 'chat'} />,
    }));

  return (
    <div className="mx-auto flex w-full max-w-[760px] flex-col gap-5 px-4 py-6 sm:px-6">
      <div className="flex items-center gap-3">
        <SearchField value={q} onChange={setQ} placeholder="Search your chats" aria-label="Search your chats" className="min-w-0 flex-1" />
        <GlassButton prominent as={Link} to={APP} size="sm">
          <Icon name="plus" size={15} /> New chat
        </GlassButton>
      </div>
      <p className="m-0 text-[13px] text-white/55">
        {state.chats.length} chat{state.chats.length === 1 ? '' : 's'}
        {query ? ` · ${chats.length} matching` : ''}
      </p>
      {chats.length ? (
        <ConversationList
          items={chats}
          linkAs={Link}
          showTime
          size="lg"
          actions={[
            { value: 'star', label: 'Star / unstar', icon: <Icon name="star" /> },
            { value: 'rename', label: 'Rename', icon: <Icon name="pencil" /> },
            { type: 'separator' },
            { value: 'delete', label: 'Delete', icon: <Icon name="trash" />, tone: 'negative' },
          ]}
          onAction={(a, item) => {
            if (a.value === 'star') dispatch({ type: 'starChat', chatId: item.value });
            if (a.value === 'delete') dispatch({ type: 'deleteChat', chatId: item.value });
          }}
          onRename={(item, title) => dispatch({ type: 'renameChat', chatId: item.value, title })}
          className="text-[#f5f4ef]"
        />
      ) : (
        <EmptyState
          icon={<Icon name={query ? 'search' : 'chat'} />}
          title={query ? `No chats match “${q}”` : 'No chats yet'}
          description={query ? 'Try other words.' : 'Your conversations will show up here.'}
          className="text-[#f5f4ef]"
        />
      )}
    </div>
  );
}
