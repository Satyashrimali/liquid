import { forwardRef, useEffect, useRef, useState } from 'react';
import { colorVars, splitGlassProps } from '../../context.js';
import { useControllable } from '../../hooks/useControllable.js';
import { useMediaQuery } from '../../hooks/useMediaQuery.js';
import { useResizable } from '../../hooks/useResizable.js';
import { cn } from '../../utils';
import { GlassModal } from '../overlays/GlassModal';
import { GlassSurface } from '../surfaces/GlassSurface';

export const APP_SHELL_LABELS = { resize: 'Resize panel', panel: 'Panel', sidebar: 'Sidebar' };

const px = (v) => (typeof v === 'number' ? `${v}px` : v);

/**
 * Page layout for AI chat apps and other tools: a sidebar on the left, the
 * main area, and an optional side panel on the right (an artifact, a
 * document, details) that people resize by dragging the handle between them
 * (or with ← / → when it has focus; double-click resets it).
 * Below `breakpoint` the sidebar becomes a drawer and the panel a full-width sheet. The sheet
 * starts closed and opens when `panelOpen` turns true; it shows only the panel content, so give
 * the panel its own close button (ctx.setPanelOpen(false)). Escape also closes it.
 *
 * `header`, `children` and `panel` can be functions that get
 * { narrow, sidebarOpen, setSidebarOpen, toggleSidebar, panelOpen, setPanelOpen, togglePanel }, e.g. to show a ☰ button
 * only on phones. ctx.panelOpen is what is on screen (on phones: the sheet).
 *
 * @param {import('react').ReactNode} [sidebar] e.g. a GlassSidebar with height="100%"
 * @param {import('react').ReactNode | Function} [header] bar at the top of the main area
 * @param {import('react').ReactNode | Function} [children] the main area (scrolls)
 * @param {import('react').ReactNode | Function} [panel] right-hand panel content
 * @param {import('react').ReactNode} [panelTitle] accessible name of the panel (and its title on phones)
 * @param {boolean} [panelOpen] / [defaultPanelOpen=true] / [onPanelOpenChange] the panel, controlled or not
 * @param {number} [panelWidth] / [defaultPanelWidth=440] / [onPanelWidthChange] px, controlled or not
 * @param {number} [minPanelWidth=300] / [maxPanelWidth=900]
 * @param {boolean} [resizable=true]
 * @param {boolean} [panelSurface=true] put the panel on a glass surface (glass settings apply to it). We recommend
 *   material="solid" for a panel full of content, see the Design guidelines.
 * @param {boolean} [sidebarOpen] / [defaultSidebarOpen=false] / [onSidebarOpenChange] the phone drawer, controlled or not
 * @param {number} [breakpoint=768] px width below which the phone layout is used
 * @param {number|string} [height='100dvh'] e.g. '100%' inside a box
 * @param {number} [gap=8] px between the parts
 * @param {number} [padding=8] px around the whole shell
 * @param {object} [colors] { text, muted, divider, accent, hover }
 * @param {Partial<typeof APP_SHELL_LABELS>} [labels]
 * @param {{ root?, sidebar?, main?, header?, content?, handle?, panel? }} [classNames]
 * Plus every glass setting (applied to the panel surface and the phone sheets).
 */
export const GlassAppShell = forwardRef(function GlassAppShell(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const {
    sidebar,
    header,
    children,
    panel,
    panelTitle,
    panelOpen,
    defaultPanelOpen = true,
    onPanelOpenChange,
    panelWidth,
    defaultPanelWidth = 440,
    onPanelWidthChange,
    minPanelWidth = 300,
    maxPanelWidth = 900,
    resizable = true,
    panelSurface = true,
    sidebarOpen,
    defaultSidebarOpen = false,
    onSidebarOpenChange,
    breakpoint = 768,
    height = '100dvh',
    gap = 8,
    padding = 8,
    labels,
    classNames = {},
    className,
    style,
    ...dom
  } = rest;

  const L = { ...APP_SHELL_LABELS, ...labels };
  const narrow = useMediaQuery(`(max-width: ${breakpoint - 0.02}px)`);
  const [drawer, setDrawer] = useControllable(sidebarOpen, defaultSidebarOpen, onSidebarOpenChange);
  const [showPanel, setShowPanel] = useControllable(panelOpen, defaultPanelOpen, onPanelOpenChange);
  const { size, handleProps } = useResizable({
    size: panelWidth,
    defaultSize: defaultPanelWidth,
    onSizeChange: onPanelWidthChange,
    min: minPanelWidth,
    max: maxPanelWidth,
    side: 'right',
  });

  // On phones the panel is a full-screen sheet: it starts closed even when panelOpen is
  // already true, and opens when panelOpen turns true (e.g. tapping "open artifact").
  const [sheet, setSheet] = useState(false);
  const prevShow = useRef(showPanel);
  useEffect(() => {
    if (narrow && showPanel && !prevShow.current) setSheet(true);
    if (!showPanel) setSheet(false);
    prevShow.current = showPanel;
  }, [narrow, showPanel]);

  // What is on screen: on phones that's the sheet.
  const panelShown = narrow ? sheet : showPanel;
  const setPanelShown = (v) => {
    if (narrow) setSheet(v);
    setShowPanel(v);
  };

  const ctx = {
    narrow,
    sidebarOpen: drawer,
    setSidebarOpen: setDrawer,
    toggleSidebar: () => setDrawer((v) => !v),
    panelOpen: panelShown,
    setPanelOpen: setPanelShown,
    togglePanel: () => setPanelShown(!panelShown),
  };
  const slot = (node) => (typeof node === 'function' ? node(ctx) : node);

  const hasPanel = panel != null && panelShown;
  const panelContent = slot(panel);

  return (
    <div
      ref={ref}
      className={cn('flex min-h-0 w-full overflow-hidden text-(--lg-text)', classNames.root, className)}
      style={{ height: px(height), gap, padding, ...colorVars(glass.colors), ...style }}
      {...dom}
    >
      {sidebar != null &&
        (narrow ? (
          <GlassModal
            {...glass}
            open={drawer}
            onOpenChange={setDrawer}
            placement="left"
            width="auto"
            closeButton={false}
            title={L.sidebar}
            // The sidebar brings its own surface: the drawer frame itself is invisible.
            material="solid"
            shadow={0}
            colors={{ ...glass.colors, background: 'transparent', border: 'transparent' }}
            className="h-full overflow-visible p-0!"
            classNames={{ header: 'sr-only', title: 'sr-only', body: 'p-0 h-full overflow-visible' }}
          >
            {sidebar}
          </GlassModal>
        ) : (
          <div className={cn('flex h-full min-h-0 shrink-0', classNames.sidebar)}>{sidebar}</div>
        ))}

      <main className={cn('flex h-full min-h-0 min-w-0 flex-1 flex-col', classNames.main)}>
        {header != null && <div className={cn('shrink-0', classNames.header)}>{slot(header)}</div>}
        <div className={cn('min-h-0 flex-1 overflow-y-auto', classNames.content)}>{slot(children)}</div>
      </main>

      {hasPanel &&
        (narrow ? (
          <GlassModal
            {...glass}
            open
            onOpenChange={(v) => {
              if (v) return;
              setSheet(false);
              setShowPanel(false);
            }}
            placement="right"
            width="100vw"
            title={panelTitle ?? L.panel}
            closeButton={false}
            classNames={{ header: 'sr-only', title: 'sr-only', body: 'p-0 h-full' }}
            className="h-full p-0!"
          >
            {panelContent}
          </GlassModal>
        ) : (
          <>
            {resizable && (
              <div
                {...handleProps}
                aria-label={L.resize}
                className={cn(
                  'group/handle relative shrink-0 cursor-col-resize touch-none outline-none',
                  classNames.handle,
                )}
                style={{ marginInline: -(gap / 2) - 1, width: gap + 2 }}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute top-1/2 left-1/2 h-10 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-current opacity-25 transition-[opacity,height] duration-200',
                    'group-hover/handle:h-16 group-hover/handle:opacity-60 group-focus-visible/handle:h-16 group-focus-visible/handle:opacity-90 group-data-dragging/handle:h-24 group-data-dragging/handle:opacity-90',
                  )}
                />
              </div>
            )}
            {panelSurface ? (
              <GlassSurface
                {...glass}
                as="aside"
                aria-label={typeof panelTitle === 'string' ? panelTitle : L.panel}
                radius={glass.radius ?? 20}
                className={cn('flex h-full min-h-0 shrink-0 flex-col overflow-hidden', classNames.panel)}
                style={{ width: size, maxWidth: '70%' }}
              >
                {panelContent}
              </GlassSurface>
            ) : (
              <aside
                aria-label={typeof panelTitle === 'string' ? panelTitle : L.panel}
                className={cn('flex h-full min-h-0 shrink-0 flex-col overflow-hidden', classNames.panel)}
                style={{ width: size, maxWidth: '70%' }}
              >
                {panelContent}
              </aside>
            )}
          </>
        ))}
    </div>
  );
});
