import { useState } from 'react';
import { GlassButton, GlassSegmented, GlassSlider, GlassSurface, GlassSwitch } from '../../../src';
import { BACKGROUNDS } from '../../data/backgrounds';
import { Backdrop } from '../../ui/Backdrop';
import { BackgroundPicker } from '../../ui/BackgroundPicker';
import { Icon } from '../../ui/Icon';

/** Live glass components floating over a photo: the proof, right under the headline. */
export function HeroStage({ bgId, setBgId }) {
  const bg = BACKGROUNDS.find((b) => b.id === bgId) ?? BACKGROUNDS[0];
  const [range, setRange] = useState('Week');

  return (
    <div className="relative isolate overflow-hidden rounded-3xl ring-1 ring-white/10">
      <Backdrop bg={bg} />
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/60" />
      <div className="relative grid min-h-[480px] place-items-center p-6 sm:p-10">
        <div className="grid w-full max-w-[520px] gap-5">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <GlassSurface radius={9999} className="grid size-20 place-items-center text-white" thickness={26} refraction={60} chromatic={0.4}>
              <Icon name="plus" size={32} strokeWidth={2.2} />
            </GlassSurface>
            <GlassSurface radius={9999} className="flex h-[70px] items-center gap-6 px-7 text-white" thickness={20}>
              <Icon name="home" size={22} />
              <Icon name="search" size={22} />
              <Icon name="heart" size={22} />
              <Icon name="user" size={22} />
            </GlassSurface>
          </div>
          <GlassSurface radius={32} className="flex flex-col gap-5 p-6 text-white" thickness={24}>
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-[#0a84ff]">
                  <Icon name="wifi" size={20} />
                </span>
                <div>
                  <p className="font-semibold">Wi-Fi</p>
                  <p className="text-[13px] text-white/65">Glass Network</p>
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
        </div>
      </div>
      <div className="absolute right-4 bottom-4 rounded-2xl bg-black/50 p-2 backdrop-blur-md">
        <BackgroundPicker value={bgId} onChange={setBgId} />
      </div>
    </div>
  );
}
