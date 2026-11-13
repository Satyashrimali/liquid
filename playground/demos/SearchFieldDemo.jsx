import { useState } from 'react';
import { GlassSearchField } from '../../src';
import { pickColors, pickGlass } from '../data/glass';

export function SearchFieldDemo({ p }) {
  const [submitted, setSubmitted] = useState('');
  return (
    <div className="flex flex-col gap-3 text-white" style={{ width: p.width, maxWidth: '100%' }}>
      <GlassSearchField
        {...pickGlass(p)}
        radius={p.radius}
        label={p.label || undefined}
        placeholder={p.placeholder || undefined}
        shortcut={p.shortcut === 'none' ? undefined : p.shortcut}
        size={p.size}
        onSubmit={setSubmitted}
        colors={pickColors({ accent: p.accent })}
      />
      {submitted && <p className="m-0 text-[13px] text-white/75 drop-shadow">Searched for “{submitted}”</p>}
    </div>
  );
}
