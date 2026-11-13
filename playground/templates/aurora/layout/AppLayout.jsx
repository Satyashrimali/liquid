import { useEffect, useState } from 'react';
import { Navigate, Outlet, useLocation, useMatch } from 'react-router';
import { GlassAppShell } from '../../../../src';
import { APP, BASE } from '../auroraData';
import { useAurora } from '../auroraStore';
import { AppHeader } from './AppHeader';
import { AppSidebar } from './AppSidebar';
import { ArtifactView } from './ArtifactView';
import { SearchPalette } from './SearchPalette';

const TITLES = { chats: 'Chats', projects: 'Projects', settings: 'Settings' };

/** The signed-in app: glass sidebar, header, the page, and the artifact panel on the right. */
export function AppLayout() {
  const { state, streaming } = useAurora();
  const { pathname } = useLocation();
  const chatMatch = useMatch(`${APP}/chat/:chatId`);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState(false);
  const [artifact, setArtifact] = useState(null); // { chatId, messageId }

  // Close the phone drawer after navigating; close the panel when leaving its chat.
  useEffect(() => {
    setSidebarOpen(false);
    setArtifact((a) => (a && a.chatId !== chatMatch?.params.chatId ? null : a));
  }, [pathname]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!state.signedIn) return <Navigate to={`${BASE}/login`} replace />;

  const chat = chatMatch ? state.chats.find((c) => c.id === chatMatch.params.chatId) : undefined;
  const section = pathname.slice(APP.length + 1).split('/')[0];
  const projectId = pathname.match(/\/projects\/([^/]+)/)?.[1];
  const title = chat?.title ?? (projectId ? state.projects.find((p) => p.id === projectId)?.title : TITLES[section]) ?? '';
  const isChatPage = !!chatMatch || pathname === APP || !!projectId;

  const artifactMsg = artifact && state.chats.find((c) => c.id === artifact.chatId)?.messages.find((m) => m.id === artifact.messageId);
  const panelOpen = !!artifactMsg?.artifact;

  return (
    <>
      <GlassAppShell
        height="100dvh"
        gap={8}
        padding={8}
        sidebarOpen={sidebarOpen}
        onSidebarOpenChange={setSidebarOpen}
        sidebar={<AppSidebar onSearch={() => setSearch(true)} />}
        panelOpen={panelOpen}
        onPanelOpenChange={(v) => !v && setArtifact(null)}
        panelTitle={artifactMsg?.artifact?.title}
        defaultPanelWidth={540}
        minPanelWidth={320}
        maxPanelWidth={820}
        material="solid"
        style={{ '--lg-solid': '#1f1e1d' }}
        classNames={{ main: 'rounded-[20px] bg-[#262624] ring-1 ring-white/[0.06]', content: 'flex flex-col' }}
        header={({ narrow, toggleSidebar }) => (
          <AppHeader
            title={title}
            chat={isChatPage ? (chat ?? null) : undefined}
            narrow={narrow}
            onMenu={toggleSidebar}
            panel={!!chat?.messages.some((m) => m.artifact) && !panelOpen}
            onTogglePanel={() => {
              const m = [...chat.messages].reverse().find((x) => x.artifact);
              if (m) setArtifact({ chatId: chat.id, messageId: m.id });
            }}
          />
        )}
        panel={
          panelOpen ? (
            <ArtifactView key={artifact.messageId} artifact={artifactMsg.artifact} streaming={streaming?.messageId === artifact.messageId} onClose={() => setArtifact(null)} />
          ) : null
        }
      >
        <Outlet context={{ openArtifact: setArtifact, openSearch: () => setSearch(true) }} />
      </GlassAppShell>
      <SearchPalette open={search} onOpenChange={setSearch} />
    </>
  );
}
