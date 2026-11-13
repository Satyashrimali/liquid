import { NumberFieldDemo } from '../../demos/NumberFieldDemo';
import { RadioGroupDemo } from '../../demos/RadioGroupDemo';
import { SearchFieldDemo } from '../../demos/SearchFieldDemo';
import { SelectDemo } from '../../demos/SelectDemo';
import { TextFieldDemo } from '../../demos/TextFieldDemo';
import { imp, jsx } from '../../lib/codegen';
import { GLASS_PROPS, glassControls, glassValues, pickColors, pickGlass } from '../glass';

const FIELD_GLASS = { thickness: 8, refraction: 30, shadow: 0.25 };
const FIELD_PROPS = [
  ['label', 'ReactNode', '-', 'Text above (or beside) the field. Clicking it focuses the input.'],
  ['description', 'ReactNode', '-', 'Help text under the field.'],
  ['error', 'ReactNode', '-', 'Replaces the description, turns the outline red and sets aria-invalid.'],
  ['leading / trailing', 'ReactNode', '-', 'Icon, unit or button inside the field, on either side.'],
  ['labelPosition', "'top' | 'left'", "'top'", 'Where the label sits.'],
  ['size', "'sm' | 'md' | 'lg'", "'md'", 'Height and text size.'],
  ['required / disabled / readOnly', 'boolean', 'false', 'Standard input states. required adds the * mark.'],
  ['colors', '{ background, text, muted, accent, border }', '-', 'accent is the focus outline; background is the field’s fill.'],
];

export const TEXT_FIELD_ENTRY = {
  slug: 'glass-text-field',
  name: 'Glass Text Field',
  tagline: 'Text input on glass with a label, help text and error, icons or add-ons on either side, a clear button and a character count. One prop turns it into a textarea that grows with its content.',
  Demo: TextFieldDemo,
  defaults: glassValues({
    label: 'Project name', placeholder: 'Type something', description: 'Shown on your public page.', error: '', size: 'md', labelPosition: 'top',
    icon: false, clearable: true, showCount: false, multiline: false, required: false, disabled: false, width: 360, radius: 14, accent: '', ...FIELD_GLASS,
  }),
  controls: [
    { key: 'label', label: 'Label', type: 'text' },
    { key: 'placeholder', label: 'Placeholder', type: 'text' },
    { key: 'description', label: 'Description', type: 'text' },
    { key: 'error', label: 'Error', type: 'text' },
    { key: 'size', label: 'Size', type: 'select', options: ['sm', 'md', 'lg'] },
    { key: 'labelPosition', label: 'Label position', type: 'select', options: ['top', 'left'] },
    { key: 'icon', label: 'Leading icon', type: 'toggle' },
    { key: 'clearable', label: 'Clear button', type: 'toggle' },
    { key: 'showCount', label: 'Character count', type: 'toggle' },
    { key: 'multiline', label: 'Multiline', type: 'toggle' },
    { key: 'required', label: 'Required', type: 'toggle' },
    { key: 'disabled', label: 'Disabled', type: 'toggle' },
    { key: 'width', label: 'Width', type: 'range', min: 200, max: 560, step: 1, unit: 'px' },
    { key: 'radius', label: 'Radius', type: 'range', min: 0, max: 28, step: 1, unit: 'px' },
    { key: 'accent', label: 'Focus colour', type: 'color' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassTextField') +
    (p.icon ? "import { Search } from 'lucide-react';\n\n" : '') +
    "const [name, setName] = useState('');\n\n" +
    jsx(
      'GlassTextField',
      {
        label: p.label || undefined,
        placeholder: p.placeholder || undefined,
        description: p.description || undefined,
        error: p.error || undefined,
        value: { raw: 'name' },
        onChange: { raw: 'setName' },
        leading: p.icon ? { raw: '<Search />' } : undefined,
        clearable: p.clearable,
        showCount: p.showCount,
        maxLength: p.showCount ? 80 : undefined,
        multiline: p.multiline,
        autoGrow: p.multiline || undefined,
        labelPosition: p.labelPosition,
        size: p.size,
        required: p.required,
        disabled: p.disabled,
        radius: p.radius,
        colors: pickColors({ accent: p.accent }),
        ...pickGlass(p),
      },
      null,
      { labelPosition: 'top', size: 'md', clearable: false, showCount: false, multiline: false, required: false, disabled: false, radius: 14, ...FIELD_GLASS },
    ),
  props: [
    ['value / defaultValue', 'string', "''", 'Controlled or uncontrolled text.'],
    ['onChange', '(value, event) => void', '-', 'Called with the new text (and the native event).'],
    ...FIELD_PROPS,
    ['clearable', 'boolean', 'false', 'Show a clear button while there is text.'],
    ['showCount', 'boolean', 'false', 'Character count; with maxLength it reads “12 / 80”.'],
    ['multiline / rows / autoGrow', 'boolean / number / boolean', 'false', 'Render a textarea; autoGrow makes it grow with the content.'],
    ['labels', 'object', 'TEXT_FIELD_LABELS', 'clear.'],
    ['classNames', 'object', '-', 'root, label, required, field, input, leading, trailing, clear, description, error, count.'],
    ['ref, ...rest', 'input props', '-', 'name, type, placeholder, autoComplete, maxLength, onFocus… and the ref go to the native input, so it works in plain forms.'],
    ...GLASS_PROPS,
  ],
};

export const NUMBER_FIELD_ENTRY = {
  slug: 'glass-number-field',
  name: 'Glass Number Field',
  tagline: 'Number input with − and + buttons. Arrow keys step too, the value stays inside min and max, and a prefix or suffix shows the unit.',
  Demo: NumberFieldDemo,
  defaults: glassValues({
    label: 'Quantity', description: '', min: 0, max: 10, step: 1, controls: 'sides', prefix: '', suffix: '', size: 'md', disabled: false, width: 220, radius: 14, accent: '', ...FIELD_GLASS,
  }),
  controls: [
    { key: 'label', label: 'Label', type: 'text' },
    { key: 'description', label: 'Description', type: 'text' },
    { key: 'min', label: 'Min', type: 'range', min: -100, max: 0, step: 1 },
    { key: 'max', label: 'Max', type: 'range', min: 1, max: 100, step: 1 },
    { key: 'step', label: 'Step', type: 'range', min: 0.1, max: 10, step: 0.1 },
    { key: 'controls', label: 'Buttons', type: 'select', options: ['sides', 'end', 'none'] },
    { key: 'prefix', label: 'Prefix', type: 'text' },
    { key: 'suffix', label: 'Suffix', type: 'text' },
    { key: 'size', label: 'Size', type: 'select', options: ['sm', 'md', 'lg'] },
    { key: 'disabled', label: 'Disabled', type: 'toggle' },
    { key: 'width', label: 'Width', type: 'range', min: 140, max: 420, step: 1, unit: 'px' },
    { key: 'radius', label: 'Radius', type: 'range', min: 0, max: 28, step: 1, unit: 'px' },
    { key: 'accent', label: 'Focus colour', type: 'color' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassNumberField') +
    'const [qty, setQty] = useState(2);\n\n' +
    jsx(
      'GlassNumberField',
      {
        label: p.label || undefined,
        description: p.description || undefined,
        value: { raw: 'qty' },
        onChange: { raw: 'setQty' },
        min: p.min,
        max: p.max,
        step: p.step,
        controls: p.controls,
        leading: p.prefix || undefined,
        trailing: p.suffix || undefined,
        size: p.size,
        disabled: p.disabled,
        radius: p.radius,
        colors: pickColors({ accent: p.accent }),
        ...pickGlass(p),
      },
      null,
      { step: 1, controls: 'sides', size: 'md', disabled: false, radius: 14, ...FIELD_GLASS },
    ),
  props: [
    ['value / defaultValue', 'number | null', 'null', 'Controlled or uncontrolled. Empty is null.'],
    ['onChange', '(value: number | null) => void', '-', 'Called on typing, on the buttons and on arrow keys.'],
    ['min / max', 'number', '-', 'Bounds. Typed values are pulled back inside on blur.'],
    ['step', 'number', '1', 'Amount the buttons and arrow keys change the value by.'],
    ['controls', "'sides' | 'end' | 'none'", "'sides'", 'Where the − / + buttons sit.'],
    ...FIELD_PROPS,
    ['labels', 'object', 'NUMBER_FIELD_LABELS', 'decrease, increase.'],
    ['classNames', 'object', '-', 'stepper, plus everything Glass Text Field has.'],
    ['ref, ...rest', 'input props', '-', 'name, placeholder, onFocus… and the ref go to the native input.'],
    ...GLASS_PROPS,
  ],
};

export const RADIO_GROUP_ENTRY = {
  slug: 'glass-radio-group',
  name: 'Glass Radio Group',
  tagline: 'Pick one option. Plain radio buttons, or each option on its own card that outlines when selected. Built on native radio inputs, so arrow keys, forms and screen readers just work.',
  Demo: RadioGroupDemo,
  defaults: glassValues({
    label: 'Plan', description: '', appearance: 'plain', orientation: 'vertical', controlPosition: 'left', size: 'md', descriptions: true, disableLast: false, disabled: false,
    width: 340, accent: '', proColor: '',
  }),
  controls: [
    { key: 'label', label: 'Label', type: 'text' },
    { key: 'description', label: 'Description', type: 'text' },
    { key: 'appearance', label: 'Appearance', type: 'select', options: ['plain', 'card'] },
    { key: 'orientation', label: 'Orientation', type: 'select', options: ['vertical', 'horizontal'] },
    { key: 'controlPosition', label: 'Dot position', type: 'select', options: ['left', 'right'] },
    { key: 'size', label: 'Size', type: 'select', options: ['sm', 'md', 'lg'] },
    { key: 'descriptions', label: 'Option descriptions', type: 'toggle' },
    { key: 'disableLast', label: 'Disable last option', type: 'toggle' },
    { key: 'disabled', label: 'Disabled', type: 'toggle' },
    { key: 'width', label: 'Width', type: 'range', min: 240, max: 640, step: 1, unit: 'px' },
    { key: 'accent', label: 'Selected colour', type: 'color' },
    { key: 'proColor', label: 'Colour for Pro only', type: 'color' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassRadioGroup') +
    "const [plan, setPlan] = useState('pro');\n\n" +
    jsx(
      'GlassRadioGroup',
      {
        label: p.label || undefined,
        description: p.description || undefined,
        options: {
          raw: `[\n    { value: 'starter', label: 'Starter'${p.descriptions ? ", description: 'For side projects. Free.'" : ''} },\n    { value: 'pro', label: 'Pro'${p.descriptions ? ", description: 'For small teams. $12 a month.'" : ''}${p.proColor ? `, color: '${p.proColor}'` : ''} },\n    { value: 'scale', label: 'Scale'${p.descriptions ? ", description: 'Unlimited seats and support.'" : ''}${p.disableLast ? ', disabled: true' : ''} },\n  ]`,
        },
        value: { raw: 'plan' },
        onChange: { raw: 'setPlan' },
        appearance: p.appearance,
        orientation: p.orientation,
        controlPosition: p.controlPosition,
        size: p.size,
        disabled: p.disabled,
        colors: pickColors({ accent: p.accent }),
        ...(p.appearance === 'card' ? pickGlass(p) : { material: p.material }),
      },
      null,
      { appearance: 'plain', orientation: 'vertical', controlPosition: 'left', size: 'md', disabled: false, thickness: 10, refraction: 35, shadow: 0.3 },
    ),
  props: [
    ['options', '{ value, label, description?, disabled?, color?, className?, style? }[]', '-', 'The choices. color is that option’s own accent when selected.'],
    ['value / defaultValue / onChange', 'string', '-', 'Selected value, controlled or not.'],
    ['name', 'string', 'generated', 'Form field name shared by the radios.'],
    ['label / description / error', 'ReactNode', '-', 'Group label and message.'],
    ['appearance', "'plain' | 'card'", "'plain'", 'Card puts each option on its own surface, outlined when selected.'],
    ['orientation', "'vertical' | 'horizontal'", "'vertical'", 'Stack or row (wraps).'],
    ['controlPosition', "'left' | 'right'", "'left'", 'Side the radio dot sits on.'],
    ['size', "'sm' | 'md' | 'lg'", "'md'", 'Dot and text size.'],
    ['required / disabled', 'boolean', 'false', 'Standard states.'],
    ['colors', '{ accent, onAccent, track, text, muted, background }', '-', 'accent is the selected dot and card outline; background fills the cards.'],
    ['classNames', 'object', '-', 'root, label, required, list, option, control, input, dot, text, optionLabel, optionDescription, description, error.'],
    ...GLASS_PROPS,
  ],
};

export const SELECT_ENTRY = {
  slug: 'glass-select',
  name: 'Glass Select',
  tagline: 'Pick one or several options from a glass list that opens under the field. Search as you type, group options, add icons and descriptions. Arrow keys, Enter and Escape work, and a name makes it submit with a plain form.',
  Demo: SelectDemo,
  defaults: glassValues({
    label: 'Open on start', placeholder: '', description: '', error: '', multiple: false, searchable: false, clearable: false, icons: true, groups: true, descriptions: false,
    disableLast: true, labelPosition: 'top', size: 'md', disabled: false, maxHeight: 320, width: 300, radius: 14, accent: '', hoverColor: '', homeColor: '', ...FIELD_GLASS,
  }),
  controls: [
    { key: 'label', label: 'Label', type: 'text' },
    { key: 'placeholder', label: 'Placeholder', type: 'text' },
    { key: 'description', label: 'Description', type: 'text' },
    { key: 'error', label: 'Error', type: 'text' },
    { key: 'multiple', label: 'Pick several', type: 'toggle' },
    { key: 'searchable', label: 'Search box', type: 'toggle' },
    { key: 'clearable', label: 'Clear button', type: 'toggle' },
    { key: 'icons', label: 'Icons', type: 'toggle' },
    { key: 'groups', label: 'Groups', type: 'toggle' },
    { key: 'descriptions', label: 'Descriptions', type: 'toggle' },
    { key: 'disableLast', label: 'A disabled option', type: 'toggle' },
    { key: 'labelPosition', label: 'Label position', type: 'select', options: ['top', 'left'] },
    { key: 'size', label: 'Size', type: 'select', options: ['sm', 'md', 'lg'] },
    { key: 'disabled', label: 'Disabled', type: 'toggle' },
    { key: 'maxHeight', label: 'List height', type: 'range', min: 120, max: 520, step: 10, unit: 'px' },
    { key: 'width', label: 'Width', type: 'range', min: 180, max: 480, step: 1, unit: 'px' },
    { key: 'radius', label: 'Radius', type: 'range', min: 0, max: 28, step: 1, unit: 'px' },
    { key: 'accent', label: 'Accent colour', type: 'color' },
    { key: 'hoverColor', label: 'Highlight colour', type: 'color' },
    { key: 'homeColor', label: 'Colour Home only', type: 'color' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassSelect') +
    (p.icons ? "import { House, Library, Calendar } from 'lucide-react';\n\n" : '') +
    `const [page, setPage] = useState(${p.multiple ? "['home']" : "'home'"});\n\n` +
    jsx(
      'GlassSelect',
      {
        label: p.label || undefined,
        placeholder: p.placeholder || undefined,
        description: p.description || undefined,
        error: p.error || undefined,
        options: {
          raw: `[\n    ${[
            ['home', 'Home', 'House', 'Pages'],
            ['library', 'Library', 'Library', 'Pages'],
            ['calendar', 'Calendar', 'Calendar', 'Pages'],
          ]
            .map(([v, l, i, g]) => `{ value: '${v}', label: '${l}'${p.icons ? `, icon: <${i} />` : ''}${p.groups ? `, group: '${g}'` : ''}${v === 'home' && p.homeColor ? `, color: '${p.homeColor}'` : ''} }`)
            .join(',\n    ')},\n    // …\n  ]`,
        },
        value: { raw: 'page' },
        onChange: { raw: 'setPage' },
        multiple: p.multiple,
        searchable: p.searchable,
        clearable: p.clearable,
        labelPosition: p.labelPosition,
        size: p.size,
        disabled: p.disabled,
        maxHeight: p.maxHeight,
        radius: p.radius,
        colors: pickColors({ accent: p.accent, hover: p.hoverColor }),
        ...pickGlass(p),
      },
      null,
      { multiple: false, searchable: false, clearable: false, labelPosition: 'top', size: 'md', disabled: false, maxHeight: 320, radius: 14, ...FIELD_GLASS },
    ),
  props: [
    ['options', '(object | string | number)[]', '[]', '{ value, label?, description?, icon?, group?, disabled?, textValue?, color?, className?, style? }. Consecutive options with the same group get a heading.'],
    ['value / defaultValue', 'any (array with multiple)', 'null / []', 'Controlled or uncontrolled.'],
    ['onChange', '(value) => void', '-', 'The new value (an array with multiple).'],
    ['multiple', 'boolean', 'false', 'Pick several. The list stays open and shows checkboxes.'],
    ['searchable / filterOption', 'boolean / (option, query) => boolean', 'false', 'A search box at the top of the list, and an optional custom match.'],
    ['clearable', 'boolean', 'false', '× to empty the selection.'],
    ['placeholder', 'ReactNode', "'Select…'", 'Shown while nothing is picked.'],
    ['name', 'string', '-', 'Hidden inputs with the value(s), so it submits with a plain form.'],
    ['open / defaultOpen / onOpenChange', '-', '-', 'Control the list yourself.'],
    ['placement / maxHeight', 'string / number', "'bottom-start' / 320", 'Where the list opens (it flips up when there’s no room) and how tall it gets before scrolling.'],
    ['renderOption / renderValue', 'function', '-', 'Replace an option row / what the closed field shows.'],
    ...FIELD_PROPS.filter(([k]) => k !== 'leading / trailing' && k !== 'required / disabled / readOnly'),
    ['leading', 'ReactNode', '-', 'Icon at the start of the field.'],
    ['required / disabled', 'boolean', 'false', 'required adds the * mark.'],
    ['colors', 'object', '-', 'accent (focus ring, checkboxes, check mark), hover (highlighted option), background, text, field, border.'],
    ['labels', 'object', 'SELECT_LABELS', 'placeholder, search, empty, clear, selected(count).'],
    ['classNames', 'object', '-', 'root, label, trigger, value, placeholder, leading, chevron, clear, popover, panel, search, list, group, option, optionIcon, optionLabel, optionDescription, check, empty, description, error.'],
    ['ref, ...rest', 'button props', '-', 'The ref and other props go to the trigger button.'],
    ...GLASS_PROPS,
  ],
};

export const SEARCH_FIELD_ENTRY = {
  slug: 'glass-search-field',
  name: 'Glass Search Field',
  tagline: 'Search box on glass with a magnifier, a clear button and Enter to submit. Give it a shortcut like / or ⌘K and it focuses from anywhere on the page. Escape clears it.',
  Demo: SearchFieldDemo,
  defaults: glassValues({ label: '', placeholder: 'Search photos, places, people', shortcut: 'mod+k', size: 'lg', width: 420, radius: 9999, accent: '', ...FIELD_GLASS }),
  controls: [
    { key: 'label', label: 'Label', type: 'text' },
    { key: 'placeholder', label: 'Placeholder', type: 'text' },
    { key: 'shortcut', label: 'Shortcut', type: 'select', options: [{ value: 'mod+k', label: '⌘K / Ctrl K' }, { value: '/', label: '/' }, { value: 'none', label: 'None' }] },
    { key: 'size', label: 'Size', type: 'select', options: ['sm', 'md', 'lg'] },
    { key: 'width', label: 'Width', type: 'range', min: 200, max: 560, step: 1, unit: 'px' },
    { key: 'radius', label: 'Radius', type: 'range', min: 0, max: 40, step: 1, unit: 'px' },
    { key: 'accent', label: 'Focus colour', type: 'color' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassSearchField') +
    "const [query, setQuery] = useState('');\n\n" +
    jsx(
      'GlassSearchField',
      {
        label: p.label || undefined,
        placeholder: p.placeholder || undefined,
        value: { raw: 'query' },
        onChange: { raw: 'setQuery' },
        onSubmit: { raw: '(q) => search(q)' },
        shortcut: p.shortcut === 'none' ? undefined : p.shortcut,
        size: p.size,
        radius: p.radius === 9999 ? { raw: '9999' } : p.radius,
        colors: pickColors({ accent: p.accent }),
        ...pickGlass(p),
      },
      null,
      { size: 'md', ...FIELD_GLASS },
    ),
  props: [
    ['value / defaultValue', 'string', "''", 'Controlled or uncontrolled.'],
    ['onChange', '(value, event) => void', '-', 'Called on typing, clearing and Escape.'],
    ['onSubmit', '(value) => void', '-', 'Enter pressed.'],
    ['shortcut', 'string', '-', "'/', 'mod+k'… Focuses the field from anywhere (mod = ⌘ on Mac, Ctrl elsewhere). A bare key never fires while typing in another field."],
    ['leading', 'ReactNode', 'magnifier', 'Replace the magnifier, or null to hide it.'],
    ['clearable', 'boolean', 'true', 'Clear button while there is text.'],
    ['labels', 'object', 'SEARCH_FIELD_LABELS', 'placeholder, clear, shortcut (the key hint text).'],
    ['classNames', 'object', '-', 'kbd, plus everything Glass Text Field has.'],
    ['...rest', '-', '-', 'Every Glass Text Field prop (label, description, size, trailing…).'],
    ...GLASS_PROPS,
  ],
};
