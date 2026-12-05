import { useEffect, useState } from 'react';
import { GlassButton, GlassTransactionStatus } from '../../src';
import { pickGlass } from '../data/glass';

const DETAILS = [
  { label: 'Paid to', value: 'Aurora Labs' },
  { label: 'Card', value: '•••• 4242' },
  { label: 'Date', value: '14 Nov 2026, 18:42' },
  { label: 'Reference', value: 'AUR-82F1-0042' },
];

/* Plays "processing" then the chosen outcome; Try again / Pay again replays it. */
export function TransactionStatusDemo({ p }) {
  const [status, setStatus] = useState('processing');
  const [run, setRun] = useState(0);
  useEffect(() => {
    setStatus('processing');
    const t = setTimeout(() => setStatus(p.outcome), p.delay);
    return () => clearTimeout(t);
  }, [run, p.outcome, p.delay]);

  return (
    <GlassTransactionStatus
      status={status}
      amount={p.amount}
      details={p.details ? DETAILS : []}
      markAppearance={p.markAppearance}
      celebrate={p.celebrate}
      className="text-white"
      actions={(s) =>
        s === 'error' ? (
          <>
            <GlassButton size="sm" className="text-white" onClick={() => setRun((n) => n + 1)}>
              Use another card
            </GlassButton>
            <GlassButton size="sm" prominent onClick={() => setRun((n) => n + 1)}>
              Try again
            </GlassButton>
          </>
        ) : s === 'success' ? (
          <GlassButton size="sm" prominent className="w-full justify-center" onClick={() => setRun((n) => n + 1)}>
            Pay again (demo)
          </GlassButton>
        ) : null
      }
      {...pickGlass(p)}
    />
  );
}
