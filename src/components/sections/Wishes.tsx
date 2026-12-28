"use client";

import { useState } from "react";
import { Lantern } from "@/components/graphics/Lantern";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { wish } from "@/content/wish";

const HUES = [42, 12, 330, 48, 20];
const SPOTS = [
  { left: "6%", top: "6%" },
  { left: "58%", top: "0%" },
  { left: "30%", top: "34%" },
  { left: "70%", top: "42%" },
  { left: "2%", top: "62%" },
];

export function Wishes({ onWish }: { onWish: (x: number, y: number) => void }) {
  const [active, setActive] = useState<number | null>(null);
  return (
    <section className="px-6 py-16">
      <SectionHeading kicker={wish.wishes.hint}>{wish.wishes.heading}</SectionHeading>
      <Reveal className="relative mx-auto mt-10 h-[30rem] w-full max-w-md">
        {wish.wishes.items.map((text, i) => {
          const spot = SPOTS[i % SPOTS.length];
          return (
            <button
              key={text}
              type="button"
              aria-label={`Open wish ${i + 1}`}
              aria-pressed={active === i}
              onClick={(event) => {
                setActive(i);
                const rect = event.currentTarget.getBoundingClientRect();
                onWish((rect.left + rect.width / 2) / window.innerWidth, (rect.top + rect.height / 2) / window.innerHeight);
              }}
              className="sway absolute transition-transform duration-500 active:scale-95"
              style={{ ...spot, "--d": `${5 + i}s`, "--delay": `${i * 0.7}s` } as React.CSSProperties}
            >
              <Lantern hue={HUES[i % HUES.length]} lit={active === i} />
            </button>
          );
        })}
      </Reveal>
      <div className="mx-auto min-h-32 max-w-sm text-center" aria-live="polite">
        {active !== null && (
          <p key={active} className="pop font-hand text-3xl leading-9 text-gold">{wish.wishes.items[active]}</p>
        )}
      </div>
    </section>
  );
}
