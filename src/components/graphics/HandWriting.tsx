/**
 * Writes a word out letter by letter, like a pen: each letter's outline is drawn in a line first,
 * then it fills with colour. Pure SVG and CSS, no script.
 */
export function HandWriting({ text, delay = 0, className = "" }: { text: string; delay?: number; className?: string }) {
  const size = 100;
  const letters = Array.from(text);
  const width = Math.max(300, letters.length * size * 0.5 + 60);
  return (
    <>
      <span className="sr-only">{text}</span>
      <svg viewBox={`0 0 ${width} 150`} className={`mx-auto block w-full overflow-visible ${className}`} aria-hidden>
        <defs>
          <linearGradient id="ink" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--rose)" />
            <stop offset="100%" stopColor="var(--gold)" />
          </linearGradient>
        </defs>
        <text
          x={width / 2}
          y="105"
          textAnchor="middle"
          style={{ fontFamily: '"Caveat Variable", "Bradley Hand", cursive', fontWeight: 700, fontSize: size }}
          fill="url(#ink)"
          stroke="var(--gold)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {letters.map((ch, i) => (
            <tspan key={i} className="write-letter" style={{ "--d": `${delay + i * 0.42}s` } as React.CSSProperties}>{ch}</tspan>
          ))}
        </text>
      </svg>
    </>
  );
}
