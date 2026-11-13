import { useEffect, useRef, useState } from 'react';
import { ArrowButton } from '../../../../src';
import { useAurora } from '../auroraStore';
import { ChatMessage } from './ChatMessage';
import { Composer } from './Composer';

/** A chat: the messages (kept scrolled to the newest while it streams) and the message box. */
export function Conversation({ chat, onOpenArtifact }) {
  const { send, regenerate, streaming } = useAurora();
  const [draft, setDraft] = useState('');
  const end = useRef(null);
  const scroller = useRef(null);
  const [atBottom, setAtBottom] = useState(true);

  // The content area of the app shell is the scroll container.
  useEffect(() => {
    scroller.current = end.current?.closest('.overflow-y-auto') ?? null;
    const el = scroller.current;
    if (!el) return undefined;
    const onScroll = () => setAtBottom(el.scrollHeight - el.scrollTop - el.clientHeight < 120);
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll the whole area down (not just the last message into view: the sticky message box would cover it).
  const toBottom = (behavior = 'auto') => scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior });
  const last = chat.messages.at(-1);
  const contentLength = last?.content?.length ?? 0;
  useEffect(() => {
    // also when a reply finishes: its action buttons appear then
    if (atBottom) requestAnimationFrame(() => toBottom());
  }, [chat.messages.length, contentLength, last?.done, streaming]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    requestAnimationFrame(() => toBottom());
  }, [chat.id]);

  const promptBefore = (i) => [...chat.messages.slice(0, i)].reverse().find((m) => m.role === 'user')?.content ?? '';

  return (
    <div className="flex min-h-full flex-col">
      <div className="mx-auto flex w-full max-w-[760px] flex-1 flex-col gap-7 px-4 pt-4 pb-6 sm:px-6">
        {chat.messages.map((m, i) => (
          <ChatMessage
            key={m.id}
            message={m}
            live={streaming?.messageId === m.id}
            onRetry={m.role === 'assistant' && !streaming ? () => regenerate(chat.id, m.id, promptBefore(i)) : undefined}
            onOpenArtifact={() => onOpenArtifact({ chatId: chat.id, messageId: m.id })}
          />
        ))}
        <div ref={end} />
      </div>
      <div className="sticky bottom-0 bg-gradient-to-t from-[#262624] from-70% to-transparent pt-6 pb-3">
        <div className="relative mx-auto w-full max-w-[760px] px-3 sm:px-6">
          {!atBottom && (
            <ArrowButton
              direction="down"
              aria-label="Jump to the newest message"
              onClick={() => toBottom('smooth')}
              className="absolute -top-12 left-1/2 -translate-x-1/2"
              size="sm"
            />
          )}
          <Composer
            value={draft}
            onChange={setDraft}
            onSend={(text) => {
              setDraft('');
              send(chat.id, text);
            }}
          />
        </div>
      </div>
    </div>
  );
}
