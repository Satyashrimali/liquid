import { useState } from 'react';
import { GlassConversationList } from '../../src';
import { CHAT_ACTIONS, RECENT_CHATS, STARRED_CHATS } from '../data/chatSamples';
import { pickColors, pickGlass } from '../data/glass';
import { withIcons } from '../lib/withIcons';
import { Icon } from '../ui/Icon';

export function ConversationListDemo({ p }) {
  const [chats, setChats] = useState(() => [...STARRED_CHATS.map((c) => ({ ...c, starred: true })), ...RECENT_CHATS]);
  const [open, setOpen] = useState('c3');

  const onAction = (action, item) => {
    if (action.value === 'star') setChats((cs) => cs.map((c) => (c.value === item.value ? { ...c, starred: !c.starred } : c)));
    if (action.value === 'delete') setChats((cs) => cs.filter((c) => c.value !== item.value));
  };
  const onRename = (item, title) => setChats((cs) => cs.map((c) => (c.value === item.value ? { ...c, title } : c)));
  const decorate = (c) => ({ ...c, icon: p.icons ? <Icon name="chat" /> : undefined });

  const starred = chats.filter((c) => c.starred).map(decorate);
  const recents = chats.filter((c) => !c.starred).map(decorate);
  const sections = [
    p.starredSection && { title: 'Starred', items: p.emptyStarred ? [] : starred, empty: 'Star chats you use often' },
    { title: 'Recents', items: p.starredSection ? recents : chats.map(decorate), collapsible: p.collapsible },
  ].filter(Boolean);

  return (
    <GlassConversationList
      {...pickGlass(p)}
      radius={p.radius}
      sections={sections}
      value={open}
      onChange={setOpen}
      actions={(item) => withIcons(CHAT_ACTIONS(item.starred))}
      onAction={onAction}
      onRename={onRename}
      showTime={p.showTime}
      showActions={p.showActions}
      size={p.size}
      surface={p.surface}
      colors={pickColors({ active: p.activeColor, hover: p.hoverColor })}
      className="text-white"
      style={{ width: p.width, maxHeight: 470, overflowY: 'auto' }}
    />
  );
}
