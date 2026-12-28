/** A small celebration drawing: two glasses with sparkles, for the closing. */
export function Toast({ size = 160 }: { size?: number }) {
  return (
    <svg width={size} height={size * 0.8} viewBox="0 0 200 160" aria-hidden>
      <g transform="rotate(-12 70 110)">
        <path d="M52 40 H88 L84 86 Q70 100 56 86Z" fill="rgba(246,198,103,0.85)" />
        <path d="M52 40 H88" stroke="#fff4e0" strokeWidth="3" strokeLinecap="round" />
        <path d="M70 96 V132 M52 134 H88" stroke="#fff4e0" strokeWidth="4" strokeLinecap="round" />
      </g>
      <g transform="rotate(12 130 110)">
        <path d="M112 40 H148 L144 86 Q130 100 116 86Z" fill="rgba(255,143,171,0.85)" />
        <path d="M112 40 H148" stroke="#fff4e0" strokeWidth="3" strokeLinecap="round" />
        <path d="M130 96 V132 M112 134 H148" stroke="#fff4e0" strokeWidth="4" strokeLinecap="round" />
      </g>
      {[[100, 22, 7], [70, 12, 4], [136, 14, 5], [100, 52, 3]].map(([x, y, r], i) => (
        <path key={i} className="twinkle" style={{ "--delay": `${i * 0.5}s` } as React.CSSProperties}
          d={`M${x} ${y - r} C${x + 1} ${y - 1} ${x + 1} ${y - 1} ${x + r} ${y} C${x + 1} ${y + 1} ${x + 1} ${y + 1} ${x} ${y + r} C${x - 1} ${y + 1} ${x - 1} ${y + 1} ${x - r} ${y} C${x - 1} ${y - 1} ${x - 1} ${y - 1} ${x} ${y - r}Z`}
          fill="#f6c667" />
      ))}
    </svg>
  );
}
