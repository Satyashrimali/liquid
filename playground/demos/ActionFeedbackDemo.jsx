import { useState } from 'react';
import { ActionFeedback, FEEDBACK_EFFECTS, GlassButton, GlassTextField } from '../../src';

/* A code field that shakes and glows red on a wrong code, green on the right one; then every effect on a button. */
export function ActionFeedbackDemo({ p }) {
  const [code, setCode] = useState('');
  const [result, setResult] = useState({ n: 0, ok: null });
  const [plays, setPlays] = useState({});
  const check = () => setResult((r) => ({ n: r.n + 1, ok: code.trim() === '2026' }));

  return (
    <div className="flex w-[520px] max-w-full flex-col items-center gap-8 text-white">
      <div className="flex w-full max-w-[360px] flex-col gap-3">
        <ActionFeedback play={result.ok === false ? result.n : null} effect="shake" intensity={p.intensity} className="w-full">
          <ActionFeedback play={result.n || null} effect="glow" color={result.ok ? '#30d158' : '#ff453a'} intensity={p.intensity} radius="14px" className="w-full">
            <GlassTextField value={code} onChange={setCode} placeholder="Enter the code (it’s 2026)" aria-label="Code" onKeyDown={(e) => e.key === 'Enter' && check()} />
          </ActionFeedback>
        </ActionFeedback>
        <GlassButton prominent className="justify-center" onClick={check}>
          Check code
        </GlassButton>
        <div className="h-5 text-center text-[13px]" aria-live="polite">
          {result.ok === true && <span className="text-[#30d158]">Correct — welcome in.</span>}
          {result.ok === false && <span className="text-[#ff6961]">That’s not it. Try 2026.</span>}
        </div>
      </div>
      <div className="flex flex-wrap justify-center gap-2.5">
        {FEEDBACK_EFFECTS.map((effect) => (
          <ActionFeedback key={effect} play={plays[effect]} effect={effect} intensity={p.intensity} color={p.color || '#30d158'} radius="999px">
            <GlassButton size="sm" className="text-white" onClick={() => setPlays((s) => ({ ...s, [effect]: (s[effect] ?? 0) + 1 }))}>
              {effect}
            </GlassButton>
          </ActionFeedback>
        ))}
      </div>
    </div>
  );
}
