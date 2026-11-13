import { GlassAvatar, GlassSidebar } from '../../src';
import { pickGlass } from '../data/glass';
import { sidebarColors } from '../data/sidebarColors';
import { Icon } from '../ui/Icon';
import { LogoMark } from '../ui/LogoMark';

const sections = (p) => [
  {
    title: p.titles ? 'Workspace' : undefined,
    items: [
      { value: 'home', label: 'Home', icon: <Icon name="home" />, ...(p.homeColor ? { background: p.homeColor, color: '#fff' } : null) },
      { value: 'analytics', label: 'Analytics', icon: <Icon name="grid" /> },
      { value: 'inbox', label: 'Inbox', icon: <Icon name="chat" />, badge: p.badges ? 12 : undefined },
      { value: 'calendar', label: 'Calendar', icon: <Icon name="calendar" /> },
    ],
  },
  {
    title: p.titles ? 'Manage' : undefined,
    items: [
      { value: 'team', label: 'Team', icon: <Icon name="user" />, badge: p.badges ? 'New' : undefined },
      { value: 'settings', label: 'Settings', icon: <Icon name="settings" /> },
    ],
  },
];

export function SidebarDemo({ p }) {
  // In the preview "whole page" and "fill parent" both fill this box; on a real page 100dvh is the viewport.
  return (
    <div style={{ height: p.fit === 'fixed' ? undefined : 552 }}>
      <GlassSidebar
        {...pickGlass(p)}
        key={p.collapsed}
        radius={p.radius}
        sections={sections(p)}
        defaultValue="analytics"
        defaultCollapsed={p.collapsed}
        collapsible={p.collapsible}
        size={p.size}
        width={p.width}
        height={p.fit === 'fixed' ? p.height : '100%'}
        colors={sidebarColors(p)}
        header={({ collapsed }) => (
          <>
            <LogoMark /> {!collapsed && 'Aurora'}
          </>
        )}
        footer={
          p.footer
            ? ({ collapsed }) => (
                <div className="flex min-w-0 items-center gap-3">
                  <GlassAvatar name="Maya Okafor" size="sm" />
                  {!collapsed && (
                    <div className="min-w-0 text-[13px] leading-tight">
                      <div className="truncate font-semibold">Maya Okafor</div>
                      <div className="truncate text-(--lg-muted)">maya@aurora.app</div>
                    </div>
                  )}
                </div>
              )
            : undefined
        }
        className={p.textColor ? undefined : 'text-white'}
      />
    </div>
  );
}
