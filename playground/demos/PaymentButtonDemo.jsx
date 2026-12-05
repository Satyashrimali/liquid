import { GlassPaymentButton, Surface } from '../../src';
import { chatSolidVars } from '../data/chatTheme';
import { pickGlass } from '../data/glass';

/* A checkout card. The fake payment succeeds, fails, or flips a coin. */
export function PaymentButtonDemo({ p }) {
  const pay = () =>
    new Promise((resolve, reject) => {
      const ok = p.outcome === 'succeed' || (p.outcome === 'random' && Math.random() > 0.5);
      setTimeout(ok ? resolve : reject, p.delay);
    });
  return (
    <Surface radius={26} className="flex w-[360px] max-w-full flex-col gap-5 p-6 text-white" style={chatSolidVars()}>
      <div className="flex items-center gap-3">
        <div className="size-12 rounded-xl bg-[linear-gradient(135deg,#0a84ff,#bf5af2)]" />
        <div className="min-w-0 flex-1">
          <div className="text-[15px] font-semibold">Aurora Pro</div>
          <div className="text-[13px] text-white/55">Yearly plan · renews 14 Nov 2027</div>
        </div>
        <div className="text-[15px] font-semibold tabular-nums">$49.00</div>
      </div>
      <div className="flex items-center justify-between rounded-xl bg-white/[0.06] px-3.5 py-3 text-[13.5px]">
        <span className="text-white/60">Card</span>
        <span className="font-mono tracking-wider">•••• 4242</span>
      </div>
      <GlassPaymentButton
        onPay={pay}
        size={p.size}
        morph={p.morph}
        celebrate={p.celebrate}
        fullWidth={p.fullWidth}
        successText={p.successText}
        errorText={p.errorText}
        className={p.fullWidth ? '' : 'self-center'}
        {...pickGlass(p)}
      >
        {p.label}
      </GlassPaymentButton>
      <p className="m-0 text-center text-[11.5px] text-white/45">Demo only — nothing is charged.</p>
    </Surface>
  );
}
