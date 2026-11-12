export function LogoMark({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <defs>
        <linearGradient id="lgm" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5ee7ff" />
          <stop offset="0.5" stopColor="#a78bfa" />
          <stop offset="1" stopColor="#ff7ab6" />
        </linearGradient>
      </defs>
      <rect x="3" y="3" width="26" height="26" rx="9" fill="none" stroke="url(#lgm)" strokeWidth="2.5" />
      <rect x="9" y="9" width="14" height="14" rx="5" fill="url(#lgm)" opacity="0.9" />
    </svg>
  );
}
