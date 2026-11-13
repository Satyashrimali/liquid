import { ButtonDemo } from '../../demos/ButtonDemo';
import { imp, jsx } from '../../lib/codegen';
import { GLASS_PROPS, glassControls, glassValues, pickGlass } from '../glass';

export const BUTTON_ENTRY = {
  slug: 'glass-button',
  name: 'Glass Button',
  tagline: 'Capsule button that swells under the pointer and springs back, like Apple’s interactive glass. It can lean toward the pointer like a magnet, and show loading, success and error in place — automatically when onClick returns a Promise.',
  Demo: ButtonDemo,
  defaults: glassValues({ label: 'Continue', size: 'xl', prominent: false, magnetic: true, strength: 0.3, range: 60, stateful: true, fail: false, stateTint: true, thickness: 14, refraction: 45 }),
  controls: [
    { key: 'label', label: 'Label', type: 'text' },
    { key: 'size', label: 'Size', type: 'select', options: ['sm', 'md', 'lg', 'xl'] },
    { key: 'prominent', label: 'Prominent', type: 'toggle' },
    { key: 'magnetic', label: 'Magnetic', type: 'toggle' },
    { key: 'strength', label: 'Magnet strength', type: 'range', min: 0.05, max: 0.8, step: 0.05 },
    { key: 'range', label: 'Magnet range', type: 'range', min: 0, max: 200, step: 5, unit: 'px' },
    { key: 'stateful', label: 'Loading → done on click', type: 'toggle' },
    { key: 'fail', label: 'Make it fail', type: 'toggle' },
    { key: 'stateTint', label: 'Green / red result', type: 'toggle' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassButton') +
    (p.stateful ? '// Return a Promise from onClick: loading while it runs, then a check (or a cross if it rejects).\n' : '') +
    jsx(
      'GlassButton',
      {
        size: p.size === 'md' ? undefined : p.size,
        prominent: p.prominent || undefined,
        magnetic: p.magnetic ? (p.strength === 0.3 ? true : p.strength) : undefined,
        magneticRange: p.magnetic && p.range !== 60 ? p.range : undefined,
        onClick: p.stateful ? { raw: '() => save()' } : undefined,
        stateTint: p.stateTint ? undefined : { raw: 'false' },
        ...pickGlass(p),
      },
      p.label,
    ),
  props: [
    ['size', "'sm' | 'md' | 'lg' | 'xl'", "'md'", 'Button height and text size.'],
    ['prominent', 'boolean', 'false', 'Tints the glass with --lg-accent. Use for the single primary action.'],
    ['magnetic', 'boolean | number', 'false', 'Lean toward the pointer as it comes near. A number is the strength, 0–1 (true = 0.3). Mouse and pen only; off with Reduce Motion.'],
    ['magneticRange', 'number', '60', 'px around the button where the pull starts.'],
    ['state', "'idle' | 'loading' | 'success' | 'error'", '-', 'Show a state in place; the width doesn’t jump. Leave it unset and return a Promise from onClick to get loading → success / error automatically.'],
    ['onStateChange', '(state) => void', '-', 'Called as the automatic state changes.'],
    ['stateDuration', 'number', '1600', 'ms the success / error state stays before returning to idle.'],
    ['stateContent', '{ loading?, success?, error? }', 'spinner / check / cross', 'Replace what each state shows, e.g. { success: <>✓ Saved</> }.'],
    ['stateTint', 'boolean', 'true', 'Success turns the glass green, error red.'],
    ['labels', 'object', 'BUTTON_LABELS', 'What screen readers announce: loading, success, error.'],
    ...GLASS_PROPS,
    ['...rest', 'button props', '-', 'onClick, disabled, type… are passed to the button.'],
  ],
};
