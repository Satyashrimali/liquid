import { Link, useLocation, useNavigate } from 'react-router';
import { GlassAccountButton, GlassConversationList, GlassSidebar, toast } from '../../../../src';
import { Icon } from '../../../ui/Icon';
import { APP, BASE } from '../auroraData';
import { timeAgo, useAurora } from '../auroraStore';
import { BrandMark } from '../parts/BrandMark';

const LANGUAGES = ['English', 'Español', 'Français', 'Deutsch', '日本語'];

/** Glass navigation: new chat, search, chats, projects, the chat list and the account menu. */
export function AppSidebar({ onSearch }) {
  const { state, dispatch } = useAurora();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const current = pathname.match(/\/chat\/([^/]+)/)?.[1] ?? null;
  const page = pathname === APP ? 'new' : pathname.startsWith(`${APP}/chats`) ? 'chats' : pathname.startsWith(`${APP}/projects`) ? 'projects' : null;

  const toItem = (c) => ({ value: c.id, title: c.title, href: `${APP}/chat/${c.id}`, time: timeAgo(c.updated) });
  const byDate = [...state.chats].sort((a, b) => b.updated - a.updated);
  const starred = byDate.filter((c) => c.starred).map(toItem);
  const recents = byDate.filter((c) => !c.starred).map(toItem);

  const actions = (item) => {
    const chat = state.chats.find((c) => c.id === item.value);
    return [
      { value: 'star', label: chat?.starred ? 'Unstar' : 'Star', icon: <Icon name="star" /> },
      { value: 'rename', label: 'Rename', icon: <Icon name="pencil" /> },
      {
        value: 'move',
        label: 'Add to project',
        icon: <Icon name="folder" />,
        items: state.projects.length
          ? state.projects.map((p) => ({ value: `move:${p.id}`, label: p.title, icon: <Icon name="folder" />, checked: chat?.projectId === p.id }))
          : [{ value: 'none', label: 'No projects yet', disabled: true }],
      },
      { type: 'separator' },
      { value: 'delete', label: 'Delete', icon: <Icon name="trash" />, tone: 'negative' },
    ];
  };

  const onAction = (action, item) => {
    if (action.value === 'star') dispatch({ type: 'starChat', chatId: item.value });
    if (action.value?.startsWith('move:')) {
      const projectId = action.value.slice(5);
      dispatch({ type: 'moveChat', chatId: item.value, projectId });
      toast.success(`Moved to ${state.projects.find((p) => p.id === projectId)?.title}`);
    }
    if (action.value === 'delete') {
      dispatch({ type: 'deleteChat', chatId: item.value });
      toast('Chat deleted');
      if (current === item.value) navigate(APP);
    }
  };

  const accountMenu = [
    { value: 'settings', label: 'Settings', icon: <Icon name="settings" />, shortcut: '⇧⌘,' },
    { value: 'usage', label: 'Usage', icon: <Icon name="usage" /> },
    { value: 'language', label: 'Language', icon: <Icon name="globe" />, items: LANGUAGES.map((l) => ({ value: `lang:${l}`, label: l, checked: state.settings.language === l })) },
    { value: 'help', label: 'Get help', icon: <Icon name="help" /> },
    { type: 'separator' },
    { value: 'home', label: 'Aurora home page', icon: <Icon name="home" /> },
    { value: 'docs', label: 'glassform docs', icon: <Icon name="code" /> },
    { type: 'separator' },
    { value: 'logout', label: 'Log out', icon: <Icon name="logout" /> },
  ];
  const onAccount = (item) => {
    if (item.value === 'settings') navigate(`${APP}/settings/profile`);
    if (item.value === 'usage') navigate(`${APP}/settings/usage`);
    if (item.value?.startsWith('lang:')) dispatch({ type: 'setSettings', patch: { language: item.value.slice(5) } });
    if (item.value === 'help') toast.info('Help isn’t part of this template');
    if (item.value === 'home') navigate(BASE);
    if (item.value === 'docs') navigate('/');
    if (item.value === 'logout') {
      dispatch({ type: 'signOut' });
      navigate(`${BASE}/login`);
    }
  };

  return (
    <GlassSidebar
      radius={20}
      width={264}
      height="100%"
      size="sm"
      collapsible
      linkAs={Link}
      value={page}
      header={({ collapsed }) => (
        <Link to={APP} className="flex items-center gap-2.5 text-inherit no-underline">
          <BrandMark /> {!collapsed && <span className="font-serif text-[19px] font-normal tracking-normal">Aurora</span>}
        </Link>
      )}
      items={[
        { value: 'new', label: 'New chat', icon: <Icon name="plus" />, href: APP },
        { value: 'search', label: 'Search', icon: <Icon name="search" />, onClick: onSearch },
        { value: 'chats', label: 'Chats', icon: <Icon name="chat" />, href: `${APP}/chats` },
        { value: 'projects', label: 'Projects', icon: <Icon name="folder" />, href: `${APP}/projects` },
      ]}
      footer={({ collapsed }) => (
        <GlassAccountButton name={state.user.name} subtitle={state.user.plan} menu={accountMenu} menuHeader={state.user.email} onSelect={onAccount} collapsed={collapsed} size="sm" />
      )}
      className="text-[#f5f4ef]"
    >
      {({ collapsed }) =>
        !collapsed && (
          <GlassConversationList
            size="sm"
            linkAs={Link}
            value={current}
            actions={actions}
            onAction={onAction}
            onRename={(item, title) => dispatch({ type: 'renameChat', chatId: item.value, title })}
            sections={[
              { title: 'Starred', items: starred, empty: 'Star chats you use often' },
              { title: 'Recents', items: recents, collapsible: true, empty: 'Your chats will show up here' },
            ]}
            className="-mx-1"
          />
        )
      }
    </GlassSidebar>
  );
}
