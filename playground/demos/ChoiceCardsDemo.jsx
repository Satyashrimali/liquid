import { useState } from 'react';
import { GlassChoiceCards } from '../../src';
import { pickGlass } from '../data/glass';
import { ThemePreview } from '../ui/ThemePreview';

export function ChoiceCardsDemo({ p }) {
  const [mode, setMode] = useState('system');

  return (
    <div className="flex w-[600px] max-w-full flex-col items-center gap-4">
      <GlassChoiceCards
        {...pickGlass(p)}
        radius={p.radius}
        label={p.label ? 'Colour mode' : undefined}
        aria-label="Colour mode"
        value={mode}
        onChange={setMode}
        columns={p.columns || undefined}
        labelPosition={p.labelPosition}
        check={p.check}
        size={p.size}
        aspectRatio={p.aspectRatio}
        options={[
          { value: 'light', label: 'Light', description: p.descriptions ? 'Always light' : undefined, preview: <ThemePreview mode="light" /> },
          { value: 'system', label: 'Match system', description: p.descriptions ? 'Follows your device' : undefined, preview: <ThemePreview mode="system" /> },
          { value: 'dark', label: 'Dark', description: p.descriptions ? 'Always dark' : undefined, preview: <ThemePreview mode="dark" /> },
        ]}
        className="w-full text-white"
      />
      <p className="m-0 text-[13px] text-white/70">Picked: {mode} · use ← → when a card has focus</p>
    </div>
  );
}
