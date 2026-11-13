import { splitGlassProps } from '../../context.js';
import { SlidingGroup } from '../shared/SlidingGroup';

/**
 * Segmented control. Any number of options; each can be text, an icon, or both.
 * Click an option, use arrow keys, or press and slide across — the thumb turns
 * to glass and follows you.
 *
 * @example
 * <GlassSegmented
 *   value={view}
 *   onChange={setView}
 *   options={[
 *     { value: 'list', label: 'List', icon: <ListIcon /> },
 *     { value: 'grid', label: 'Grid', icon: <GridIcon /> },
 *     { value: 'map',  icon: <MapIcon />, 'aria-label': 'Map' }, // icon only
 *   ]}
 * />
 *
 * @param {{ value: string, label?: React.ReactNode, icon?: React.ReactNode, disabled?: boolean, 'aria-label'?: string }[]} options
 * @param {string} value
 * @param {(value: string) => void} onChange
 * @param {boolean} [showLabels=true] hide labels for an icon-only control
 * @param {boolean} [fullWidth] stretch to the container, options share the width equally
 * @param {object} [thumbGlass] glass settings for the sliding thumb
 * @param {'glass'|'pill'|'underline'|'none'} [indicator='glass'] how the selection looks; it slides between options in every style
 * @param {boolean} [surface=true] false = no glass capsule behind the options (e.g. underline tabs on a card)
 */
export function GlassSegmented(props) {
  const [glass, { options, ...rest }] = splitGlassProps(props);
  return <SlidingGroup layout="segmented" role="radiogroup" optionRole="radio" items={options} glass={glass} {...rest} />;
}
