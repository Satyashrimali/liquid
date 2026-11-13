import { splitGlassProps } from '../../context.js';
import { SlidingGroup } from '../shared/SlidingGroup';

/**
 * Floating tab bar. Pass any icons (lucide-react, heroicons, your own SVGs…).
 * Tap a tab, or press and slide across the bar — the selection lens turns to
 * glass, follows your finger, and lands on the tab you release over.
 * The selected tab colour is --lg-tab-active (defaults to the text colour; set it to var(--lg-accent) to tint).
 *
 * @example
 * import { Home, Search, Heart, User } from 'lucide-react';
 *
 * <GlassTabBar
 *   value={tab}
 *   onChange={setTab}
 *   items={[
 *     { value: 'home',    label: 'Home',    icon: <Home /> },
 *     { value: 'search',  label: 'Search',  icon: <Search /> },
 *     { value: 'saved',   label: 'Saved',   icon: <Heart /> },
 *     { value: 'profile', label: 'Profile', icon: <User /> },
 *   ]}
 * />
 *
 * @param {{ value: string, icon?: React.ReactNode, label?: React.ReactNode, disabled?: boolean, 'aria-label'?: string }[]} items
 * @param {string} value
 * @param {(value: string) => void} onChange
 * @param {boolean} [showLabels=true] labels under the icons
 * @param {boolean} [fullWidth] stretch to the container
 * @param {object} [thumbGlass] glass settings for the selection lens
 * @param {'glass'|'pill'|'underline'|'none'} [indicator='glass'] how the selection looks; it slides between options in every style
 * @param {boolean} [surface=true] false = no glass capsule behind the options (e.g. underline tabs on a card)
 */
export function GlassTabBar(props) {
  const [glass, rest] = splitGlassProps(props);
  return <SlidingGroup layout="tabbar" role="tablist" optionRole="tab" glass={glass} {...rest} />;
}
