import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Plays a full text back in uneven chunks, like a streaming API, for the demos.
 * @param {string} full
 * @param {{ chunk?: [number, number], interval?: number, autoStart?: boolean }} [o] chunk = min / max characters per tick
 */
export function useFakeStream(full, { chunk = [2, 14], interval = 60, autoStart = false } = {}) {
  const [text, setText] = useState(autoStart ? '' : full);
  const [streaming, setStreaming] = useState(autoStart);
  const timer = useRef();
  const pos = useRef(0);

  const stop = useCallback(() => {
    clearInterval(timer.current);
    setStreaming(false);
  }, []);

  const start = useCallback(() => {
    clearInterval(timer.current);
    pos.current = 0;
    setText('');
    setStreaming(true);
    timer.current = setInterval(() => {
      pos.current = Math.min(full.length, pos.current + chunk[0] + Math.floor(Math.random() * (chunk[1] - chunk[0] + 1)));
      setText(full.slice(0, pos.current));
      if (pos.current >= full.length) {
        clearInterval(timer.current);
        setStreaming(false);
      }
    }, interval);
  }, [full, chunk, interval]);

  useEffect(() => {
    if (autoStart) start();
    return () => clearInterval(timer.current);
  }, [full]); // eslint-disable-line react-hooks/exhaustive-deps

  return { text, streaming, start, stop };
}
