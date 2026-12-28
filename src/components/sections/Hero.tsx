import { CharPortrait } from "@/components/graphics/CharPortrait";
import { Reveal } from "@/components/ui/Reveal";
import { Sparkle } from "@/components/graphics/Sparkle";
import { wish } from "@/config/wish";

export function Hero({ started }: { started: boolean }) {
  return (
    <section className="relative flex flex-col items-center px-5 pb-20 pt-16 text-center">
      <Sparkle size={22} className="twinkle absolute left-[10%] top-24" />
      <Sparkle size={14} className="twinkle absolute right-[12%] top-40" color="var(--rose)" />
      <Reveal>
        <p className="font-hand text-3xl text-gold">{wish.hero.title}</p>
        <h1 className="shimmer-text font-serif text-5xl font-semibold leading-tight sm:text-6xl">{wish.friend.name}</h1>
      </Reveal>
      <div className="mt-8 w-full max-w-sm sm:max-w-md">
        {/* The portrait starts drawing only after the gate opens, so she sees it appear. */}
        {started && (
          <CharPortrait src={wish.friend.photo} text={wish.friend.name} label={`${wish.friend.name}, drawn from the letters of her name`} />
        )}
      </div>
      <Reveal delay={300} className="mt-6 max-w-xs">
        <p className="font-hand text-2xl text-cream/85">{wish.hero.caption}</p>
      </Reveal>
      <svg viewBox="0 0 24 40" className="mt-10 h-10 w-6 animate-bounce text-cream/50" aria-hidden>
        <path d="M12 4 V32 M4 24 L12 33 L20 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </section>
  );
}
