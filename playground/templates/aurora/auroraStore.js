import { createContext, useContext } from 'react';
import { SEED } from './auroraData';
import { replyByKind } from './auroraReplies';

/** Seed messages store only the kind of sample reply; fill in its content, thinking and artifact. */
function hydrate(state) {
  return {
    ...state,
    chats: state.chats.map((c) => ({
      ...c,
      messages: c.messages.map((m) => {
        if (m.role !== 'assistant' || m.content != null || !m.kind) return m;
        const r = replyByKind(m.kind);
        return r ? { ...m, content: r.content, thinking: r.thinking, thinkingTime: r.thinking ? 4 : undefined, artifact: r.artifact } : m;
      }),
    })),
  };
}

/* State of the Aurora template: chats, projects, settings. Saved in localStorage. */

export const STORAGE_KEY = 'aurora-template-v1';
export const AuroraContext = createContext(null);

/** { state, dispatch, send, stop, streaming } from the nearest AuroraProvider. */
export function useAurora() {
  const ctx = useContext(AuroraContext);
  if (!ctx) throw new Error('useAurora must be used inside <AuroraProvider>');
  return ctx;
}

export const uid = (p = 'id') => `${p}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;

export function loadState() {
  try {
    const raw = typeof localStorage !== 'undefined' && localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const s = JSON.parse(raw);
      if (s?.version === SEED.version) return hydrate({ ...SEED, ...s, settings: { ...SEED.settings, ...s.settings } });
    }
  } catch {
    // private mode or bad data: start fresh
  }
  return hydrate(SEED);
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // storage full or blocked: keep working in memory
  }
}

const touch = (chat) => ({ ...chat, updated: Date.now() });
const mapChat = (state, id, fn) => ({ ...state, chats: state.chats.map((c) => (c.id === id ? fn(c) : c)) });
const mapProject = (state, id, fn) => ({ ...state, projects: state.projects.map((p) => (p.id === id ? fn(p) : p)) });

export function reducer(state, a) {
  switch (a.type) {
    case 'signIn':
      return { ...state, signedIn: true };
    case 'signOut':
      return { ...state, signedIn: false };
    case 'reset':
      return hydrate({ ...SEED, signedIn: true });

    case 'newChat':
      return { ...state, chats: [{ id: a.id, title: a.title, starred: false, projectId: a.projectId ?? null, updated: Date.now(), messages: [] }, ...state.chats] };
    case 'addMessage':
      return mapChat(state, a.chatId, (c) => touch({ ...c, messages: [...c.messages, a.message] }));
    case 'updateMessage':
      return mapChat(state, a.chatId, (c) => ({ ...c, messages: c.messages.map((m) => (m.id === a.messageId ? { ...m, ...a.patch } : m)) }));
    case 'removeMessagesFrom':
      return mapChat(state, a.chatId, (c) => ({ ...c, messages: c.messages.slice(0, c.messages.findIndex((m) => m.id === a.messageId)) }));
    case 'renameChat':
      return mapChat(state, a.chatId, (c) => ({ ...c, title: a.title }));
    case 'starChat':
      return mapChat(state, a.chatId, (c) => ({ ...c, starred: !c.starred }));
    case 'moveChat':
      return mapChat(state, a.chatId, (c) => ({ ...c, projectId: a.projectId }));
    case 'deleteChat':
      return { ...state, chats: state.chats.filter((c) => c.id !== a.chatId) };

    case 'newProject':
      return { ...state, projects: [{ id: a.id, title: a.title, description: a.description ?? '', instructions: '', starred: false, updated: Date.now(), files: [] }, ...state.projects] };
    case 'updateProject':
      return mapProject(state, a.id, (p) => ({ ...p, ...a.patch, updated: Date.now() }));
    case 'starProject':
      return mapProject(state, a.id, (p) => ({ ...p, starred: !p.starred }));
    case 'addFiles':
      return mapProject(state, a.id, (p) => ({ ...p, files: [...p.files, ...a.files], updated: Date.now() }));
    case 'removeFile':
      return mapProject(state, a.id, (p) => ({ ...p, files: p.files.filter((_, i) => i !== a.index) }));
    case 'deleteProject':
      return { ...state, projects: state.projects.filter((p) => p.id !== a.id), chats: state.chats.map((c) => (c.projectId === a.id ? { ...c, projectId: null } : c)) };

    case 'setSettings':
      return { ...state, settings: { ...state.settings, ...a.patch, caps: { ...state.settings.caps, ...a.patch.caps } } };
    default:
      return state;
  }
}

/** “Just now”, “5 min ago”, “Yesterday”, “3 days ago”, “12 Oct”. */
export function timeAgo(ts) {
  const s = (Date.now() - ts) / 1000;
  if (s < 60) return 'Just now';
  if (s < 3600) return `${Math.floor(s / 60)} min ago`;
  if (s < 86400) return `${Math.floor(s / 3600)} hour${s < 7200 ? '' : 's'} ago`;
  if (s < 172800) return 'Yesterday';
  if (s < 7 * 86400) return `${Math.floor(s / 86400)} days ago`;
  return new Date(ts).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
}
