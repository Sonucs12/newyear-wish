/** A glowing paper lantern. [lit] makes it brighter once its wish is open. */
export function Lantern({ lit = false, hue = 42, size = 84 }: { lit?: boolean; hue?: number; size?: number }) {
  const id = `g${hue}`;
  return (
    <svg width={size} height={size * 1.35} viewBox="0 0 80 108" aria-hidden className="overflow-visible">
      <defs>
        <radialGradient id={id} cx="50%" cy="55%" r="60%">
          <stop offset="0%" stopColor={`hsl(${hue} 100% ${lit ? 85 : 72}%)`} />
          <stop offset="100%" stopColor={`hsl(${hue - 14} 90% ${lit ? 58 : 46}%)`} />
        </radialGradient>
      </defs>
      <ellipse cx="40" cy="58" rx={lit ? 56 : 44} ry={lit ? 56 : 44} fill={`hsl(${hue} 100% 65%)`} opacity={lit ? 0.3 : 0.14} />
      <line x1="40" y1="0" x2="40" y2="14" stroke="#e8c27a" strokeWidth="2" />
      <rect x="26" y="12" width="28" height="8" rx="3" fill="#7a3b1d" />
      <path d="M26 20 C6 34 6 78 26 92 H54 C74 78 74 34 54 20Z" fill={`url(#${id})`} />
      <path d="M40 20 C30 38 30 74 40 92 M40 20 C50 38 50 74 40 92" fill="none" stroke="rgba(122,59,29,0.35)" strokeWidth="1.4" />
      <rect x="26" y="90" width="28" height="8" rx="3" fill="#7a3b1d" />
      <path d="M40 100 L36 108 M40 100 L44 108" stroke="#e8c27a" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
