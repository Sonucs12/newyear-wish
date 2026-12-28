/** A night sky of twinkling stars. Positions are fixed so the server and browser draw the same sky. */
const STARS = Array.from({ length: 70 }, (_, i) => {
  const a = (i * 9301 + 49297) % 233280;
  const b = (i * 7919 + 12345) % 233280;
  return { x: (a / 233280) * 100, y: (b / 233280) * 100, r: 0.5 + ((i * 37) % 10) / 9, d: 2 + (i % 5), delay: (i % 7) * 0.4 };
});

export function StarField({ className = "" }: { className?: string }) {
  return (
    <svg className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} aria-hidden>
      {STARS.map((s, i) => (
        <circle
          key={i}
          cx={`${s.x}%`}
          cy={`${s.y}%`}
          r={s.r}
          fill="#fff4e0"
          className="twinkle"
          style={{ "--d": `${s.d}s`, "--delay": `${s.delay}s` } as React.CSSProperties}
        />
      ))}
    </svg>
  );
}
