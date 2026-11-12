import { GlassAccordion } from '../../src';
import { FAQ } from '../data/dataSamples';
import { pickGlass } from '../data/glass';

export function AccordionDemo({ p }) {
  return (
    <GlassAccordion
      {...pickGlass(p)}
      key={`${p.type}-${p.appearance}`}
      items={FAQ}
      type={p.type}
      defaultValue={p.type === 'multiple' ? ['ship'] : 'ship'}
      collapsible={p.collapsible}
      indicator={p.indicator}
      indicatorPosition={p.indicatorPosition}
      dividers={p.dividers}
      appearance={p.appearance}
      radius={p.radius}
      style={{ width: p.width, maxWidth: '100%' }}
    />
  );
}
