import { useContext, useMemo } from 'react';
import { GlassContext } from '../../context.js';

/**
 * Optional. Sets default glass settings for every component inside it.
 * Props on an individual component still win.
 *
 * @example
 * <GlassProvider thickness={30} chromatic={0.5}>
 *   <App />
 * </GlassProvider>
 */
export function GlassProvider({ children, ...defaults }) {
  const parent = useContext(GlassContext);
  const key = JSON.stringify(defaults);
  const value = useMemo(() => ({ ...parent, ...JSON.parse(key) }), [parent, key]);
  return <GlassContext.Provider value={value}>{children}</GlassContext.Provider>;
}
