import { useState } from 'react';
import { Button, GlassButton, GlassDivider, Surface, TextField } from '../../src';
import { chatSolidVars } from '../data/chatTheme';
import { Icon } from '../ui/Icon';

/* The divider shown where it's most used: between sign-in options on a login card. */
export function DividerDemo({ p }) {
  const [email, setEmail] = useState('');
  const divider = <GlassDivider label={p.label || undefined} labelPosition={p.labelPosition} lineStyle={p.lineStyle} spacing={p.spacing} />;

  return (
    <div className="flex flex-col items-center gap-5">
      <Surface radius={24} className="flex w-[380px] max-w-full flex-col gap-4 p-7" style={chatSolidVars()}>
        <div className="text-center">
          <div className="text-[22px] font-semibold tracking-tight">Welcome back</div>
          <div className="mt-1 text-[13px] text-white/60">Sign in to continue to Aurora</div>
        </div>
        <Button className="w-full justify-center">Continue with Google</Button>
        <Button className="w-full justify-center">Continue with Apple</Button>
        {divider}
        <TextField type="email" placeholder="Enter your email" aria-label="Email" value={email} onChange={setEmail} />
        <GlassButton prominent className="w-full justify-center">
          Continue with email
        </GlassButton>
        <p className="m-0 text-center text-[11.5px] leading-relaxed text-white/50">By continuing, you agree to the Terms of Service and Privacy Policy.</p>
      </Surface>
      <Surface radius={14} className="flex items-center gap-1 px-3 py-1.5 text-[13px]" style={chatSolidVars()}>
        <span className="px-2">Bold</span>
        <GlassDivider orientation="vertical" lineStyle={p.lineStyle} spacing={4} className="h-5" />
        <span className="px-2">Italic</span>
        <GlassDivider orientation="vertical" lineStyle={p.lineStyle} spacing={4} className="h-5" />
        <span className="flex items-center gap-1 px-2">
          <Icon name="photo" size={15} /> Image
        </span>
      </Surface>
    </div>
  );
}
