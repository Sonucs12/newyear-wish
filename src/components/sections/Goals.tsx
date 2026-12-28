import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { goals, goalsIntro } from "@/content/goals";

/** What I wish for her life in 2027. */
export function Goals() {
  return (
    <section className="px-6 py-16">
      <SectionHeading kicker={goalsIntro.kicker}>{goalsIntro.heading}</SectionHeading>
      <ul className="mx-auto mt-10 flex max-w-md flex-col gap-4">
        {goals.map((g, i) => (
          <li key={g.title}>
            <Reveal delay={60}>
              <div
                className="flex items-start gap-4 rounded-3xl bg-gradient-to-br from-white/12 to-white/4 p-5 ring-1 ring-white/15 shadow-[0_16px_30px_-16px_rgba(0,0,0,0.8)]"
                style={{ transform: `rotate(${i % 2 ? 0.8 : -0.8}deg)` }}
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-gold/90 to-rose/90 text-2xl shadow-[0_0_24px_rgba(246,198,103,0.35)]" aria-hidden>
                  {g.emoji}
                </span>
                <div>
                  <h3 className="font-serif text-xl text-cream">{g.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-cream/75">{g.text}</p>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
      <Reveal className="mx-auto mt-10 max-w-xs text-center">
        <p className="shimmer-text font-hand text-3xl leading-9">{goalsIntro.closing}</p>
      </Reveal>
    </section>
  );
}
