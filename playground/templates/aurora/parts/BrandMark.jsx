import { ACCENT } from '../auroraData';

/** Aurora's placeholder logo: a soft four-point star in the accent colour. */
export function BrandMark({ size = 22, className = '' }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" className={`shrink-0 ${className}`}>
      <defs>
        <linearGradient id="aurora-mark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a5b4ff" />
          <stop offset="1" stopColor={ACCENT} />
        </linearGradient>
      </defs>
      <path d="M12 1.8c.5 5.4 2.6 8.6 10.2 10.2-7.6 1.6-9.7 4.8-10.2 10.2-.5-5.4-2.6-8.6-10.2-10.2C9.4 10.4 11.5 7.2 12 1.8z" fill="url(#aurora-mark)" />
    </svg>
  );
}
