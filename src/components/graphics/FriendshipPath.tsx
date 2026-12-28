"use client";

import { useCallback, useRef } from "react";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { Reveal } from "@/components/ui/Reveal";
import { Sparkle } from "./Sparkle";
import { ChatStack } from "@/components/ui/ChatStack";
import type { Memory } from "@/content/memories";

const ROW = 690; // height of one stop, in px
const WIDTH = 360;

/** A winding road that draws itself as you scroll, with a memory at every bend. */
export function FriendshipPath({ milestones }: { milestones: Memory[] }) {
  const box = useRef<HTMLDivElement>(null);
  const road = useRef<SVGPathElement>(null);
  const glow = useRef<SVGPathElement>(null);
  const height = milestones.length * ROW;

  const points = milestones.map((_, i) => ({ x: i % 2 === 0 ? 96 : WIDTH - 96, y: ROW * i + 70 }));
  // Each leg bends by half of its own length, so a short first leg does not swing wide through the text.
  let d = `M ${WIDTH / 2} 0`;
  let from = { x: WIDTH / 2, y: 0 };
  for (const p of points) {
    const k = (p.y - from.y) / 2;
    d += ` C ${from.x} ${from.y + k}, ${p.x} ${p.y - k}, ${p.x} ${p.y}`;
    from = p;
  }
  const tail = (height - from.y) / 2;
  d += ` C ${from.x} ${from.y + tail}, ${WIDTH / 2} ${height - tail}, ${WIDTH / 2} ${height}`;

  const draw = useCallback((value: number) => {
    for (const path of [road.current, glow.current]) {
      if (!path) continue;
      const length = path.getTotalLength();
      path.style.strokeDasharray = `${length}`;
      path.style.strokeDashoffset = `${length * (1 - value)}`;
    }
  }, []);
  useScrollProgress(box, draw);

  return (
    <div ref={box} className="relative mx-auto w-full max-w-md" style={{ height }}>
      <svg viewBox={`0 0 ${WIDTH} ${height}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
        <path d={d} fill="none" stroke="rgba(255,244,224,0.12)" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" />
        <path ref={glow} d={d} fill="none" stroke="var(--rose)" strokeWidth="9" strokeLinecap="round" opacity="0.22" style={{ filter: "blur(6px)" }} />
        <path ref={road} d={d} fill="none" stroke="url(#road)" strokeWidth="3.5" strokeLinecap="round" />
        <defs>
          <linearGradient id="road" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--gold)" />
            <stop offset="100%" stopColor="var(--rose)" />
          </linearGradient>
        </defs>
      </svg>
      {milestones.map((m, i) => {
        const left = i % 2 === 0;
        return (
          <div key={m.title} className="absolute w-full" style={{ top: ROW * i, height: ROW }}>
            <span className="absolute -translate-x-1/2" style={{ left: `${(points[i].x / WIDTH) * 100}%`, top: 70 - 13 }}>
              <Sparkle size={26} className="twinkle" />
            </span>
            <Reveal
              className={`absolute top-6 w-[58%] ${left ? "right-0 pl-2 text-left" : "left-0 pr-2 text-right"}`}
              delay={100}
            >
              <h3 className="font-hand text-2xl leading-6 text-gold">{m.title}</h3>
              <p className="mt-1 text-sm leading-5 text-cream/80">{m.text}</p>
            </Reveal>
            <Reveal className="absolute inset-x-0 top-[170px]" delay={150}>
              <ChatStack cards={m.cards} offset={left ? -14 : 14} />
            </Reveal>
          </div>
        );
      })}
    </div>
  );
}
