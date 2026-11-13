import { useCallback, useEffect, useRef, useState } from 'react';
import { replyFor } from './auroraReplies';
import { uid } from './auroraStore';

const TICK = 40; // ms between chunks
const THINK_MS = 1400; // how long “Thinking…” shows before the answer starts

/**
 * Sends a message and streams the sample reply into the store: a thinking
 * phase, then the answer in small chunks, like a real streaming API.
 * Returns { send(chatId, text), regenerate(chatId, assistantMessageId, prompt), stop(), streaming }.
 */
export function useReplyStreamer(dispatch) {
  const [streaming, setStreaming] = useState(null); // { chatId, messageId }
  const timers = useRef([]);
  const clear = () => {
    timers.current.forEach((t) => clearTimeout(t) || clearInterval(t));
    timers.current = [];
  };
  useEffect(() => clear, []);

  const finish = useCallback(
    (chatId, messageId, patch = {}) => {
      clear();
      dispatch({ type: 'updateMessage', chatId, messageId, patch: { done: true, thinkingActive: false, ...patch } });
      setStreaming(null);
    },
    [dispatch],
  );

  const streamInto = useCallback(
    (chatId, prompt) => {
      clear();
      const reply = replyFor(prompt);
      const messageId = uid('m');
      const started = Date.now();
      dispatch({
        type: 'addMessage',
        chatId,
        message: { id: messageId, role: 'assistant', content: '', thinking: reply.thinking, thinkingActive: !!reply.thinking, artifact: reply.artifact, done: false },
      });
      setStreaming({ chatId, messageId });

      const write = () => {
        let pos = 0;
        const full = reply.content;
        const iv = setInterval(() => {
          pos = Math.min(full.length, pos + 3 + Math.floor(Math.random() * 10));
          dispatch({ type: 'updateMessage', chatId, messageId, patch: { content: full.slice(0, pos) } });
          if (pos >= full.length) finish(chatId, messageId);
        }, TICK);
        timers.current.push(iv);
      };

      if (reply.thinking) {
        timers.current.push(
          setTimeout(() => {
            dispatch({ type: 'updateMessage', chatId, messageId, patch: { thinkingActive: false, thinkingTime: (Date.now() - started) / 1000 } });
            write();
          }, THINK_MS),
        );
      } else write();
    },
    [dispatch, finish],
  );

  const send = useCallback(
    (chatId, text) => {
      dispatch({ type: 'addMessage', chatId, message: { id: uid('m'), role: 'user', content: text } });
      streamInto(chatId, text);
    },
    [dispatch, streamInto],
  );

  const regenerate = useCallback(
    (chatId, assistantMessageId, prompt) => {
      dispatch({ type: 'removeMessagesFrom', chatId, messageId: assistantMessageId });
      streamInto(chatId, prompt);
    },
    [dispatch, streamInto],
  );

  const stop = useCallback(() => {
    if (streaming) finish(streaming.chatId, streaming.messageId, { stopped: true });
  }, [streaming, finish]);

  return { send, regenerate, stop, streaming };
}
