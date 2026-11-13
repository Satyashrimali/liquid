import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button, Divider, GlassButton, Surface, TextField } from '../../../../src';
import { APP } from '../auroraData';
import { useAurora } from '../auroraStore';

/** Sign-in card: two providers, “OR”, email. Any option signs in to the demo. */
export function SignInCard({ title, subtitle, className = '' }) {
  const { dispatch } = useAurora();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [error, setError] = useState(null);
  const signIn = () => {
    dispatch({ type: 'signIn' });
    navigate(APP);
  };

  return (
    <Surface radius={24} className={`flex w-full max-w-[400px] flex-col gap-4 p-7 text-[#f5f4ef] ${className}`} style={{ '--lg-solid': '#1f1e1d' }}>
      {(title || subtitle) && (
        <div className="text-center">
          {title && <h2 className="m-0 font-serif text-[26px] font-normal tracking-tight">{title}</h2>}
          {subtitle && <p className="mt-1 mb-0 text-[13px] text-white/55">{subtitle}</p>}
        </div>
      )}
      <Button className="w-full justify-center" onClick={signIn} style={{ '--lg-solid': '#30302e' }}>
        Continue with Google
      </Button>
      <Button className="w-full justify-center" onClick={signIn} style={{ '--lg-solid': '#30302e' }}>
        Continue with Apple
      </Button>
      <Divider label="OR" />
      <form
        className="flex flex-col gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          if (!/^\S+@\S+\.\S+$/.test(email)) return setError('Enter a valid email address');
          signIn();
        }}
      >
        <TextField type="email" placeholder="Enter your email" aria-label="Email" value={email} onChange={(v) => (setEmail(v), setError(null))} error={error} />
        <GlassButton prominent type="submit" className="w-full justify-center">
          Continue with email
        </GlassButton>
      </form>
      <p className="m-0 text-center text-[11.5px] leading-relaxed text-white/45">This is a demo: any option signs you in, and nothing leaves your browser.</p>
    </Surface>
  );
}
