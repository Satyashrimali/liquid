import { CheckboxDemo } from '../../demos/CheckboxDemo';
import { imp, jsx } from '../../lib/codegen';

export const CHECKBOX_ENTRY = {
  slug: 'glass-checkbox',
  name: 'Glass Checkbox',
  group: 'Inputs',
  tagline:
    'Checkbox with a label and description. Solid at rest, filled with the accent when checked, with a springy check mark. Supports the indeterminate “some selected” state. Lightweight enough to sit in every table row.',
  Demo: CheckboxDemo,
  defaults: { label: 'Messages', description: 'Direct messages and replies', size: 'md', indeterminate: false, disabled: false },
  controls: [
    { key: 'label', label: 'Label', type: 'text' },
    { key: 'description', label: 'Description', type: 'text' },
    { key: 'size', label: 'Size', type: 'select', options: ['sm', 'md', 'lg'] },
    { key: 'indeterminate', label: 'Indeterminate', type: 'toggle' },
    { key: 'disabled', label: 'Disabled', type: 'toggle' },
  ],
  code: (p) =>
    imp('GlassCheckbox') +
    `const [on, setOn] = useState(true);\n\n` +
    jsx(
      'GlassCheckbox',
      {
        checked: { raw: 'on' },
        onChange: { raw: 'setOn' },
        label: p.label || undefined,
        description: p.description || undefined,
        size: p.size,
        indeterminate: p.indeterminate,
        disabled: p.disabled,
      },
      null,
      { size: 'md', indeterminate: false, disabled: false },
    ),
  props: [
    ['checked', 'boolean', '-', 'Controlled state.'],
    ['defaultChecked', 'boolean', 'false', 'Initial state when uncontrolled.'],
    ['onChange', '(checked) => void', '-', 'Called when toggled.'],
    ['indeterminate', 'boolean', 'false', 'Dash instead of a check, for “some selected”.'],
    ['label', 'ReactNode', '-', 'Text next to the box. Clicking it toggles.'],
    ['description', 'ReactNode', '-', 'Secondary line under the label.'],
    ['size', "'sm' | 'md' | 'lg'", "'md'", 'Box size.'],
    ['disabled', 'boolean', 'false', 'Disables the checkbox.'],
    ['classNames', 'object', '-', 'root, box, input, icon, label, description.'],
    ['...rest', 'input props', '-', 'name, value, required, aria-label… go to the native input, so it works in forms.'],
  ],
};
