"use client";

import { StarField } from "@/components/graphics/StarField";
import { Sparkle } from "@/components/graphics/Sparkle";
import { Button } from "@/components/ui/Button";
import { wish } from "@/content/wish";

/** The first screen: 2026 turns into 2027, then she taps to open the surprise. */
export function Gate({ open, onOpen }: { open: boolean; onOpen: () => void }) {
  const prefix = String(wish.year).slice(0, 3);
  const before = String(wish.previousYear).slice(-1);
  const after = String(wish.year).slice(-1);
  return (
    <section
      aria-hidden={open}
      className={`fixed inset-0 z-40 flex flex-col items-center justify-center overflow-hidden bg-night-1 px-6 text-center transition-all duration-[1400ms] ease-in-out ${open ? "pointer-events-none -translate-y-full opacity-0" : ""}`}
    >
      <StarField />
      <Sparkle size={28} className="twinkle absolute left-[14%] top-[18%]" />
      <Sparkle size={18} className="twinkle absolute right-[16%] top-[28%]" color="var(--rose)" />
      <p className="relative font-hand text-3xl text-gold">{wish.gate.hint}</p>
      <div className="relative my-6 flex h-[1.1em] items-start overflow-hidden font-serif text-[5.5rem] font-semibold leading-none sm:text-[8rem]">
        <span className="shimmer-text">{prefix}</span>
        <span className="relative block h-full overflow-hidden">
          <span className="digit-roll flex flex-col">
            <span className="block h-[1.1em] shimmer-text">{before}</span>
            <span className="block h-[1.1em] shimmer-text">{after}</span>
          </span>
        </span>
      </div>
      <p className="relative mb-10 max-w-xs text-cream/70">for {wish.friend.name}</p>
      <Button onClick={onOpen} className="relative">
        {wish.gate.button}
        <Sparkle size={16} color="var(--night-1)" />
      </Button>
    </section>
  );
}
