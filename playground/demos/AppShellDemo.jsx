import { useState } from 'react';
import { GlassAccountButton, GlassAppShell, GlassChatComposer, GlassConversationList, GlassModelPicker, GlassSidebar, Message, MessageActions, Surface } from '../../src';
import { MARKDOWN_SAMPLES } from '../data/chatContent';
import { ACCOUNT_MENU, CHAT_ACTIONS, MODELS, RECENT_CHATS, SAMPLE_USER, STARRED_CHATS } from '../data/chatSamples';
import { CHAT_THEME, chatSolidVars } from '../data/chatTheme';
import { pickGlass } from '../data/glass';
import { useFakeStream } from '../lib/useFakeStream';
import { withIcons } from '../lib/withIcons';
import { Icon } from '../ui/Icon';
import { LogoMark } from '../ui/LogoMark';

const ICON_BUTTON =
  'grid size-8 cursor-pointer place-items-center rounded-[10px] border-0 bg-transparent p-0 text-inherit opacity-75 transition hover:bg-white/10 hover:opacity-100';

export function AppShellDemo({ p }) {
  const [chat, setChat] = useState('c3');
  const [page, setPage] = useState(null);
  const [model, setModel] = useState('aurora-pro');
  const title = [...STARRED_CHATS, ...RECENT_CHATS].find((c) => c.value === chat)?.title ?? 'New chat';
  const glass = pickGlass(p);
  const [asked, setAsked] = useState('Can you turn our notes into a three-week launch plan?');
  const reply = useFakeStream(MARKDOWN_SAMPLES.answer);

  const sidebar = (
    <GlassSidebar
      {...glass}
      radius={20}
      width={250}
      collapsible
      size="sm"
      value={page}
      onChange={setPage}
      header={({ collapsed }) => (
        <>
          <LogoMark /> {!collapsed && 'Aurora'}
        </>
      )}
      items={[
        { value: 'new', label: 'New chat', icon: <Icon name="plus" /> },
        { value: 'chats', label: 'Chats', icon: <Icon name="chat" /> },
        { value: 'projects', label: 'Projects', icon: <Icon name="folder" /> },
        { value: 'artifacts', label: 'Artifacts', icon: <Icon name="grid" /> },
      ]}
      footer={({ collapsed }) => (
        <GlassAccountButton {...glass} name={SAMPLE_USER.name} subtitle={SAMPLE_USER.plan} menu={withIcons(ACCOUNT_MENU('English'))} menuHeader={SAMPLE_USER.email} collapsed={collapsed} size="sm" />
      )}
      className="text-white"
    >
      {({ collapsed }) =>
        !collapsed && (
          <GlassConversationList
            {...glass}
            size="sm"
            value={chat}
            onChange={(v) => {
              setChat(v);
              setPage(null);
            }}
            actions={(item) => withIcons(CHAT_ACTIONS(STARRED_CHATS.includes(item)))}
            sections={[
              { title: 'Starred', items: STARRED_CHATS },
              { title: 'Recents', items: RECENT_CHATS, collapsible: true },
            ]}
            className="-mx-1"
          />
        )
      }
    </GlassSidebar>
  );

  return (
    <div className="h-[600px] w-full max-w-[1100px]">
      <GlassAppShell
        {...glass}
        material={p.panelMaterial}
        height="100%"
        gap={p.gap}
        padding={0}
        sidebar={sidebar}
        resizable={p.resizable}
        panelSurface={p.panelSurface}
        defaultPanelWidth={320}
        minPanelWidth={240}
        maxPanelWidth={560}
        panelTitle="Launch plan.md"
        className="text-white"
        style={chatSolidVars(CHAT_THEME.sidebar)}
        classNames={{ main: 'rounded-[20px] overflow-hidden' }}
        header={({ narrow, toggleSidebar, panelOpen, togglePanel }) => (
          <Surface radius={0} className="flex items-center gap-2 border-b border-white/10 px-3 py-2 text-white" style={chatSolidVars(CHAT_THEME.page)}>
            {narrow && (
              <button type="button" aria-label="Open sidebar" className={ICON_BUTTON} onClick={toggleSidebar}>
                <Icon name="menu" size={18} />
              </button>
            )}
            <span className="min-w-0 flex-1 truncate text-[14px] font-medium">{page ? page[0].toUpperCase() + page.slice(1) : title}</span>
            <GlassModelPicker {...glass} models={MODELS} value={model} onChange={setModel} className="text-white" />
            <button type="button" aria-label={panelOpen ? 'Close panel' : 'Open panel'} className={ICON_BUTTON} onClick={togglePanel}>
              <Icon name="sidebar" size={18} className="-scale-x-100" />
            </button>
          </Surface>
        )}
        panel={({ setPanelOpen }) => (
          <div className="flex h-full min-h-0 flex-col">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 text-[13px] font-medium">
              Launch plan.md
              <button type="button" aria-label="Close panel" className={ICON_BUTTON} onClick={() => setPanelOpen(false)}>
                <Icon name="close" size={16} />
              </button>
            </div>
            <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-4 text-[13px] leading-relaxed text-white/80">
              <h3 className="text-[17px] font-semibold text-white">Spring campaign launch</h3>
              <p>Goal: 2,000 sign-ups in the first two weeks, from the newsletter, two partner posts and a short video.</p>
              <ul className="list-disc space-y-1 pl-5">
                <li>Week 1: teaser posts and the landing page</li>
                <li>Week 2: launch email and partner posts</li>
                <li>Week 3: customer stories and retargeting</li>
              </ul>
              <p>Drag the handle on the left edge of this panel to resize it.</p>
            </div>
          </div>
        )}
      >
        {/* Content is solid (Message), the composer is a glass control: the recommended split. */}
        <Surface radius={0} className="flex min-h-full flex-col gap-6 px-6 pt-6 text-white" style={{ ...chatSolidVars(CHAT_THEME.page), '--lg-solid-border': 'transparent' }}>
          <Message role="user" content={asked} size="sm" colors={{ background: CHAT_THEME.bubble }} />
          <Message
            role="assistant"
            content={reply.text}
            streaming={reply.streaming}
            smooth
            size="sm"
            markdownProps={{ codeBlock: { surface: false } }}
            actions={<MessageActions copyText={MARKDOWN_SAMPLES.answer} onRetry={reply.start} onFeedback={() => {}} />}
          />
          <div className="sticky bottom-0 mt-auto bg-gradient-to-t from-[#262624] from-60% to-transparent pt-4 pb-4">
            <GlassChatComposer
              {...glass}
              size="md"
              placeholder="Reply to Aurora…"
              streaming={reply.streaming}
              onStop={reply.stop}
              onSubmit={(text) => {
                setAsked(text);
                reply.start();
              }}
              className="text-white"
            />
          </div>
        </Surface>
      </GlassAppShell>
    </div>
  );
}
