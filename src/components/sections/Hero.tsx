"use client";

import { useState } from "react";
import { CharPortrait } from "@/components/graphics/CharPortrait";
import { HandWriting } from "@/components/graphics/HandWriting";
import { Sparkle } from "@/components/graphics/Sparkle";
import { wish } from "@/content/wish";

/** Her whole picture, drawn from the letters of her name flying in from all over the screen. */
export function Hero({ started }: { started: boolean }) {
  const [photo, setPhoto] = useState(true);
  return (
    <header className="relative h-svh min-h-[54rem] lg:min-h-[64rem] w-full overflow-hidden">
      {/* The portrait starts drawing only after the gate opens, so she sees it appear. */}
      {started && (
        <CharPortrait
          src={wish.friend.photo}
          text={wish.friend.name}
          onKind={setPhoto}
          padTop={104}
          padBottom={210}
          label={`${wish.friend.name}, drawn from the letters of her name`}
        />
      )}
      <Sparkle size={22} className="twinkle absolute left-[10%] top-24" />
      <Sparkle size={14} className="twinkle absolute right-[12%] top-40" color="var(--rose)" />
      {/* Big, and sitting a little over the top of the picture. */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 px-5 pt-5 text-center">
        <p className="shimmer-text font-hand text-6xl font-bold leading-none drop-shadow-[0_4px_18px_rgba(0,0,0,0.9)] sm:text-7xl lg:text-8xl">
          {wish.hero.title}
        </p>
      </div>
      <div className="absolute inset-x-0 bottom-0 flex flex-col items-center px-5 pb-8 text-center">
        {started && photo && (
          <h1 className="w-full max-w-[15rem] sm:max-w-[17rem] drop-shadow-[0_4px_18px_rgba(0,0,0,0.7)]">
            <HandWriting text={wish.friend.name} delay={2.2} />
          </h1>
        )}
        <p className="mt-2 max-w-xs font-hand text-2xl text-cream/85">{wish.hero.caption}</p>
        <svg viewBox="0 0 24 40" className="mt-4 h-9 w-6 animate-bounce text-cream/60" aria-hidden>
          <path d="M12 4 V32 M4 24 L12 33 L20 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </header>
  );
}
