import { lazy, Suspense, useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router';
import { CategoriesPage } from '../pages/CategoriesPage';
import { CategoryRoute } from '../pages/CategoryRoute';
import { ComponentRoute } from '../pages/ComponentRoute';
import { Guidelines } from '../pages/Guidelines';
import { Home } from '../pages/Home';
import { Installation } from '../pages/Installation';
import { DEFAULT_BG } from '../data/backgrounds';
import { Header } from './Header';
import { ScrollToTop } from './ScrollToTop';
import { Sidebar } from './Sidebar';

// Templates are whole apps: loaded only when someone opens one.
const AuroraApp = lazy(() => import('../templates/aurora/AuroraApp').then((m) => ({ default: m.AuroraApp })));

/** Site shell: header, sidebar, and the routed page. */
export function Layout() {
  const [bgId, setBgId] = useState(DEFAULT_BG); // preview background, shared across pages
  const [menu, setMenu] = useState(false);
  const { pathname } = useLocation();

  // Close the mobile menu after navigating.
  useEffect(() => {
    setMenu(false);
  }, [pathname]);

  // Templates take over the whole screen.
  if (pathname.startsWith('/templates/aurora')) {
    return (
      <Suspense fallback={<div className="min-h-dvh bg-[#262624]" />}>
        <Routes>
          <Route path="/templates/aurora/*" element={<AuroraApp />} />
        </Routes>
      </Suspense>
    );
  }

  // The landing page is full width, without the docs header and sidebar.
  if (pathname === '/') {
    return (
      <div className="min-h-screen bg-ink font-sans">
        <ScrollToTop />
        <Home />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ink font-sans">
      <ScrollToTop />
      <Header menuOpen={menu} onToggleMenu={() => setMenu((m) => !m)} />

      <div className="mx-auto flex max-w-[1400px] gap-10 px-4 sm:px-6">
        <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-60 shrink-0 overflow-y-auto py-8 lg:block">
          <Sidebar />
        </aside>

        {menu && (
          <div className="fixed inset-x-0 top-14 bottom-0 z-30 overflow-y-auto bg-black px-4 py-6 lg:hidden">
            <Sidebar onNavigate={() => setMenu(false)} />
          </div>
        )}

        <main className="min-w-0 flex-1 py-8 pb-24">
          <Routes>
            <Route path="/installation" element={<Installation />} />
            <Route path="/guidelines" element={<Guidelines />} />
            <Route path="/categories" element={<CategoriesPage />} />
            <Route path="/categories/:slug" element={<CategoryRoute />} />
            <Route path="/components" element={<Navigate to="/categories" replace />} />
            <Route path="/components/:slug" element={<ComponentRoute bgId={bgId} setBgId={setBgId} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
