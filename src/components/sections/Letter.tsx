"use client";

import { Heart } from "@/components/graphics/Heart";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useInView } from "@/hooks/useInView";
import { useTypewriter } from "@/hooks/useTypewriter";
import { wish } from "@/content/wish";

export function Letter() {
  const [ref, seen] = useInView<HTMLDivElement>(0.4);
  const greeting = useTypewriter(`Dear ${wish.friend.name},`, seen, 70);
  return (
    <section className="px-6 py-16">
      <SectionHeading>{wish.letter.heading}</SectionHeading>
      <div className="mx-auto mt-10 max-w-md">
        <div ref={ref} className="min-h-12 font-hand text-4xl text-gold">
          {greeting.shown}
          {!greeting.done && <span className="ml-0.5 inline-block w-0.5 animate-pulse bg-gold align-middle">&nbsp;</span>}
        </div>
        <div className="mt-4 space-y-5">
          {wish.letter.paragraphs.map((text, i) => (
            <Reveal key={text} delay={i * 120}>
              <p className="font-hand text-[1.7rem] leading-9 text-cream/90">{text}</p>
            </Reveal>
          ))}
        </div>
        <Reveal delay={200} className="mt-8 flex items-center justify-end gap-2">
          <p className="font-hand text-2xl text-rose">{wish.letter.signOff}, {wish.from.name}</p>
          <Heart size={22} className="twinkle" />
        </Reveal>
      </div>
    </section>
  );
}
