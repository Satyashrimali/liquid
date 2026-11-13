import { ColorControl } from './ColorControl';
import { RangeControl } from './RangeControl';
import { SelectControl } from './SelectControl';
import { TextControl } from './TextControl';
import { ToggleControl } from './ToggleControl';

const BY_TYPE = { color: ColorControl, range: RangeControl, toggle: ToggleControl, select: SelectControl, text: TextControl };

/** Renders a Customize panel from a schema: [{ key, label, type, ...typeSpecificProps }]. */
export function ControlsGrid({ schema, values, onChange }) {
  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
      {schema.map(({ key, type, ...rest }) => {
        const Control = BY_TYPE[type] ?? TextControl;
        return <Control key={key} {...rest} value={values[key]} onChange={(v) => onChange(key, v)} />;
      })}
    </div>
  );
}
