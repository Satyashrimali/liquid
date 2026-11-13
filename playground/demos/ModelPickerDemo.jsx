import { useState } from 'react';
import { GlassModelPicker, GlassSurface } from '../../src';
import { MODELS, MORE_MODELS } from '../data/chatSamples';
import { pickGlass } from '../data/glass';
import { Icon } from '../ui/Icon';

export function ModelPickerDemo({ p }) {
  const [model, setModel] = useState('aurora-pro');
  const [effort, setEffort] = useState('high');
  const [thinking, setThinking] = useState(false);

  return (
    <div className="flex flex-col items-center gap-3">
      {/* Stand-in for the chat composer the picker normally sits in. */}
      <GlassSurface radius={24} className="flex w-[520px] max-w-full flex-col gap-3 p-3 text-white">
        <div className="px-2 pt-1 text-[15px] text-white/60">How can I help you today?</div>
        <div className="flex items-center justify-between gap-2">
          <span className="grid size-8 place-items-center rounded-full border border-white/20 text-white/80">
            <Icon name="plus" size={16} />
          </span>
          <div className="flex items-center gap-2">
            <GlassModelPicker
              {...pickGlass(p)}
              radius={p.radius}
              models={p.moreModels ? [...MODELS, ...MORE_MODELS] : MODELS}
              value={model}
              onChange={setModel}
              efforts={p.effort ? undefined : false}
              effort={effort}
              onEffortChange={setEffort}
              thinking={p.thinking ? thinking : undefined}
              onThinkingChange={p.thinking ? setThinking : undefined}
              showEffortInTrigger={p.showEffortInTrigger}
              placement={p.placement}
              width={p.width}
              size={p.size}
              className="text-white"
            />
            <span className="grid size-8 place-items-center rounded-full bg-white text-black">
              <Icon name="arrowUp" size={16} />
            </span>
          </div>
        </div>
      </GlassSurface>
      <p className="m-0 text-[13px] text-white/80 drop-shadow">
        {model} · effort {effort}
        {p.thinking ? ` · thinking ${thinking ? 'on' : 'off'}` : ''}
      </p>
    </div>
  );
}
