import { Reveal } from "./Reveal";

export function SectionHeading({ children, kicker }: { children: string; kicker?: string }) {
  return (
    <Reveal className="mx-auto max-w-xl px-6 text-center">
      {kicker && <p className="font-hand text-2xl text-gold">{kicker}</p>}
      <h2 className="font-serif text-3xl leading-tight text-cream sm:text-4xl">{children}</h2>
      <svg viewBox="0 0 120 12" className="mx-auto mt-4 h-3 w-28" aria-hidden>
        <path d="M2 6 Q 20 0 40 6 T 80 6 T 118 6" fill="none" stroke="var(--gold)" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </Reveal>
  );
}
