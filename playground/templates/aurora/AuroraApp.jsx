import { GlassProvider, GlassToaster } from '../../../src';
import { Route, Routes } from 'react-router';
import { ACCENT } from './auroraData';
import { AuroraProvider } from './AuroraProvider';
import { AppLayout } from './layout/AppLayout';
import { ChatPage } from './pages/ChatPage';
import { ChatsPage } from './pages/ChatsPage';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { NewChatPage } from './pages/NewChatPage';
import { ProjectPage } from './pages/ProjectPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { SettingsPage } from './pages/SettingsPage';

/**
 * Aurora: a sample AI chat app built only from glassform components, in a
 * dark-grey theme. Mounted by the docs site at /templates/aurora.
 * Glass is used for controls and navigation; content is solid (see the Design guidelines).
 */
export function AuroraApp() {
  return (
    <AuroraProvider>
      <GlassProvider blur={16} saturation={1.3}>
        <div
          className="min-h-dvh bg-[#262624] font-sans text-[#f5f4ef] antialiased"
          style={{ '--lg-accent': ACCENT, '--lg-on-accent': '#0d0d12', '--lg-solid': '#30302e', '--lg-solid-border': 'rgb(255 255 255 / 0.1)', colorScheme: 'dark' }}
        >
          <Routes>
            <Route index element={<LandingPage />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="app" element={<AppLayout />}>
              <Route index element={<NewChatPage />} />
              <Route path="chat/:chatId" element={<ChatPage />} />
              <Route path="chats" element={<ChatsPage />} />
              <Route path="projects" element={<ProjectsPage />} />
              <Route path="projects/:projectId" element={<ProjectPage />} />
              <Route path="settings/:section?" element={<SettingsPage />} />
            </Route>
            <Route path="*" element={<LandingPage />} />
          </Routes>
          <GlassToaster position="bottom-center" />
        </div>
      </GlassProvider>
    </AuroraProvider>
  );
}
