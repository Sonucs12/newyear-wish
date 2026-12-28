export function Heart({ size = 24, className = "", color = "var(--rose)" }: { size?: number; className?: string; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden>
      <path d="M12 21 C-4 10 4 -1 12 6 C20 -1 28 10 12 21Z" fill={color} />
    </svg>
  );
}
