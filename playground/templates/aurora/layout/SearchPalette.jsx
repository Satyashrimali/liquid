import { useNavigate } from 'react-router';
import { GlassCommandPalette } from '../../../../src';
import { Icon } from '../../../ui/Icon';
import { APP } from '../auroraData';
import { timeAgo, useAurora } from '../auroraStore';

/** ⌘K search over chats and projects, plus a few actions. */
export function SearchPalette({ open, onOpenChange }) {
  const { state } = useAurora();
  const navigate = useNavigate();

  const sections = [
    {
      title: 'Chats',
      items: [...state.chats]
        .sort((a, b) => b.updated - a.updated)
        .map((c) => ({
          value: `${APP}/chat/${c.id}`,
          label: c.title,
          meta: timeAgo(c.updated),
          icon: <Icon name="chat" />,
          keywords: c.messages.map((m) => (typeof m.content === 'string' ? m.content.slice(0, 200) : '')).join(' '),
        })),
    },
    { title: 'Projects', items: state.projects.map((p) => ({ value: `${APP}/projects/${p.id}`, label: p.title, description: p.description, icon: <Icon name="folder" /> })) },
    {
      title: 'Actions',
      items: [
        { value: APP, label: 'New chat', icon: <Icon name="plus" /> },
        { value: `${APP}/settings/appearance`, label: 'Appearance settings', icon: <Icon name="sun" />, keywords: 'theme dark light' },
        { value: `${APP}/settings/profile`, label: 'Settings', icon: <Icon name="settings" /> },
      ],
    },
  ];

  return (
    <GlassCommandPalette
      open={open}
      onOpenChange={onOpenChange}
      sections={sections}
      onSelect={(item) => navigate(item.value)}
      labels={{ placeholder: 'Search chats and projects…' }}
      className="text-[#f5f4ef]"
    />
  );
}
