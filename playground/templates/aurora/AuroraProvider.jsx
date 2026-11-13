import { useEffect, useMemo, useReducer } from 'react';
import { AuroraContext, loadState, reducer, saveState } from './auroraStore';
import { useReplyStreamer } from './useReplyStreamer';

/** Holds the Aurora template's state, saves it to localStorage, and runs the sample replies. */
export function AuroraProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadState);
  const { send, regenerate, stop, streaming } = useReplyStreamer(dispatch);

  // Save at most twice a second (streaming updates many times a second).
  useEffect(() => {
    const t = setTimeout(() => saveState(state), 500);
    return () => clearTimeout(t);
  }, [state]);

  const value = useMemo(() => ({ state, dispatch, send, regenerate, stop, streaming }), [state, send, regenerate, stop, streaming]);
  return <AuroraContext.Provider value={value}>{children}</AuroraContext.Provider>;
}
