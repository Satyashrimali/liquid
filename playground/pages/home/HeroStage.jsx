import { useState } from 'react';
import { GlassButton, GlassChatComposer, GlassModelPicker, GlassSegmented, GlassSlider, GlassSurface, GlassSwitch } from '../../../src';
import { BACKGROUNDS } from '../../data/backgrounds';
import { Backdrop } from '../../ui/Backdrop';
import { BackgroundPicker } from '../../ui/BackgroundPicker';
import { Icon } from '../../ui/Icon';

const MODELS = [
  { value: 'pro', label: 'Aurora Pro', description: 'Most capable' },
  { value: 'flash', label: 'Aurora Flash', description: 'Fastest', effort: false },
];

/** Live glass components floating over a photo: the proof, next to the headline. Everything here works. */
export function HeroStage({ bgId, setBgId }) {
  const bg = BACKGROUNDS.find((b) => b.id === bgId) ?? BACKGROUNDS[0];
  const [range, setRange] = useState('Week');
  const [model, setModel] = useState('pro');
  const [sent, setSent] = useState(null);

  return (
    <div className="relative isolate overflow-hidden rounded-[32px] ring-1 ring-white/10">
      <Backdrop bg={bg} />
      <div className="absolute inset-0 bg-gradient-to-b from-black/5 via-transparent to-black/55" />
      <div className="relative flex min-h-[540px] flex-col items-center justify-center gap-5 p-5 pb-20 sm:p-8 sm:pb-20">
        <div className="flex w-full max-w-[480px] flex-wrap items-center justify-center gap-4">
          <GlassSurface radius={9999} className="grid size-[72px] place-items-center text-white" thickness={26} refraction={60} chromatic={0.4}>
            <Icon name="plus" size={30} strokeWidth={2.2} />
          </GlassSurface>
          <GlassSurface radius={9999} className="flex h-16 items-center gap-6 px-7 text-white" thickness={20}>
            <Icon name="home" size={21} />
            <Icon name="search" size={21} />
            <Icon name="heart" size={21} />
            <Icon name="user" size={21} />
          </GlassSurface>
        </div>

        <GlassSurface radius={30} className="flex w-full max-w-[480px] flex-col gap-4 p-5 text-white" thickness={24}>
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-full bg-[#0a84ff]">
                <Icon name="wifi" size={20} />
              </span>
              <div>
                <p className="m-0 font-semibold">Wi-Fi</p>
                <p className="m-0 text-[13px] text-white/65">Glass Network</p>
              </div>
            </div>
            <GlassSwitch defaultChecked aria-label="Wi-Fi" />
          </div>
          <GlassSlider defaultValue={62} aria-label="Brightness" className="px-3" />
          <div className="flex items-center justify-between gap-3">
            <GlassSegmented aria-label="Range" value={range} onChange={setRange} options={['Day', 'Week', 'Month'].map((v) => ({ value: v, label: v }))} />
            <GlassButton aria-label="Notifications" className="size-11 px-0 text-white">
              <Icon name="bell" size={20} />
            </GlassButton>
          </div>
        </GlassSurface>

        <div className="w-full max-w-[480px]">
          <GlassChatComposer
            placeholder={sent ? `Sent: “${sent}”` : 'Ask anything…'}
            onSubmit={(t) => setSent(t.length > 28 ? `${t.slice(0, 26)}…` : t)}
            trailing={<GlassModelPicker models={MODELS} value={model} onChange={setModel} className="text-white" />}
            className="text-white"
          />
        </div>
      </div>
      <div className="absolute right-4 bottom-4 rounded-2xl bg-black/50 p-2 backdrop-blur-md">
        <BackgroundPicker value={bgId} onChange={setBgId} />
      </div>
    </div>
  );
}
