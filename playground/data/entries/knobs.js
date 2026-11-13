import { SliderDemo } from '../../demos/SliderDemo';
import { SwitchDemo } from '../../demos/SwitchDemo';
import { imp, jsx } from '../../lib/codegen';
import { glassValues, KNOB_CONTROLS, KNOB_GLASS_PROPS, pickGlass } from '../glass';

/* The two controls whose knob turns to glass while touched. */
export const SWITCH_ENTRY = {
  slug: 'glass-switch',
  name: 'Glass Switch',
  tagline: 'Toggle you can click or slide. The knob is solid at rest and turns into liquid glass while pressed or dragged — straight from Apple’s guidance for controls.',
  Demo: SwitchDemo,
  defaults: glassValues({ thickness: 10, refraction: 35, chromatic: 0.35, blur: 0, scale: 1.6 }),
  controls: [{ key: 'scale', label: 'Preview zoom', type: 'range', min: 1, max: 3, step: 0.1 }, ...KNOB_CONTROLS],
  code: (p) =>
    imp('GlassSwitch') + jsx('GlassSwitch', { ...pickGlass(p), defaultChecked: true }, null, { thickness: 10, refraction: 35, chromatic: 0.35, blur: 0 }),
  props: [
    ['checked', 'boolean', '-', 'Controlled state.'],
    ['defaultChecked', 'boolean', 'false', 'Initial state when uncontrolled.'],
    ['onChange', '(checked) => void', '-', 'Called when toggled (click or slide).'],
    ['disabled', 'boolean', 'false', 'Disables the switch.'],
    ...KNOB_GLASS_PROPS,
  ],
};

export const SLIDER_ENTRY = {
  slug: 'glass-slider',
  name: 'Glass Slider',
  tagline: 'Slider with a thumb that becomes a magnifying glass lens while you drag it.',
  Demo: SliderDemo,
  defaults: glassValues({ thickness: 10, refraction: 40, chromatic: 0.4, blur: 0, width: 420 }),
  controls: [{ key: 'width', label: 'Width', type: 'range', min: 200, max: 560, step: 1, unit: 'px' }, ...KNOB_CONTROLS],
  code: (p) =>
    imp('GlassSlider') + jsx('GlassSlider', { ...pickGlass(p), defaultValue: 40 }, null, { thickness: 10, refraction: 40, chromatic: 0.4, blur: 0 }),
  props: [
    ['value', 'number', '-', 'Controlled value.'],
    ['defaultValue', 'number', '50', 'Initial value when uncontrolled.'],
    ['min / max / step', 'number', '0 / 100 / 1', 'Range and step size.'],
    ['onChange', '(value) => void', '-', 'Called while dragging and on keyboard input.'],
    ...KNOB_GLASS_PROPS,
  ],
};
