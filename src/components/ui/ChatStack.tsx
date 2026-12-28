"use client";

import { useRef, useState } from "react";
import type { MemoryCard } from "@/content/memories";
import { wish } from "@/content/wish";

const TILT = [0, -5, 4, -3];

function Card({ card }: { card: MemoryCard }) {
  const [broken, setBroken] = useState(false);
  const showImage = card.image && !broken;
  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden rounded-2xl bg-[#0b141a] shadow-[0_24px_40px_-14px_rgba(0,0,0,0.85),0_0_0_1px_rgba(255,255,255,0.1)]">
      <div className="flex h-12 shrink-0 items-center gap-2 bg-[#1f2c34] px-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-gold to-rose text-sm font-bold text-night-1">
          {wish.friend.name.slice(0, 1)}
        </span>
        <span className="min-w-0 flex-1 leading-tight">
          <span className="block truncate text-sm font-medium text-white">{wish.friend.name}</span>
          <span className="block truncate text-[11px] text-[#8696a0]">{card.date ?? "online"}</span>
        </span>
      </div>
      <div
        className="relative flex-1 overflow-hidden"
        style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.045) 1px, transparent 1px)", backgroundSize: "14px 14px" }}
      >
        {showImage ? (
          // The screenshots are your own files in /public/memories, so a plain img is enough here.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={card.image} alt={card.caption ?? "A chat screenshot"} draggable={false} onError={() => setBroken(true)} ref={(el) => { if (el && el.complete && el.naturalWidth === 0) setBroken(true); }} className="h-full w-full select-none object-cover object-top" />
        ) : (
          <div className="flex h-full flex-col justify-center gap-2 p-3">
            {(card.lines ?? []).map((line, i) => (
              <div
                key={i}
                className={`max-w-[82%] rounded-xl px-3 py-1.5 text-[13px] leading-snug text-white ${line.from === "me" ? "ml-auto rounded-tr-sm bg-[#005c4b]" : "rounded-tl-sm bg-[#202c33]"}`}
              >
                {line.text}
                {line.time && <span className="ml-2 align-bottom text-[10px] text-white/50">{line.time}{line.from === "me" ? " ✓✓" : ""}</span>}
              </div>
            ))}
          </div>
        )}
        {card.caption && showImage && (
          <span className="absolute inset-x-2 bottom-2 rounded-lg bg-black/55 px-2 py-1 text-center text-xs text-white backdrop-blur">{card.caption}</span>
        )}
      </div>
      {/* Soft shadow around the inside of the card edges. */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl shadow-[inset_0_0_30px_rgba(0,0,0,0.5)]" />
    </div>
  );
}

/** Cards lying on top of each other. Swipe or tap the top one to bring the next one forward. */
export function ChatStack({ cards, offset = 0 }: { cards: MemoryCard[]; offset?: number }) {
  const n = cards.length;
  const [top, setTop] = useState(0);
  const [dx, setDx] = useState(0);
  const [flying, setFlying] = useState<1 | -1 | 0>(0);
  const start = useRef<number | null>(null);
  const moved = useRef(false);
  const [dragging, setDragging] = useState(false);

  const fly = (dir: 1 | -1) => {
    if (n < 2 || flying) return;
    setFlying(dir);
    setTimeout(() => { setTop((t) => (t + 1) % n); setFlying(0); setDx(0); }, 280);
  };

  const onDown = (e: React.PointerEvent) => {
    if (n < 2 || flying) return;
    start.current = e.clientX;
    moved.current = false;
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    if (start.current === null) return;
    const d = e.clientX - start.current;
    if (Math.abs(d) > 6) moved.current = true;
    setDx(d);
  };
  const onUp = () => {
    if (start.current === null) return;
    start.current = null;
    setDragging(false);
    if (!moved.current) return fly(1); // a tap
    if (Math.abs(dx) > 70) fly(dx > 0 ? 1 : -1);
    else setDx(0);
  };

  return (
    <div className="mx-auto w-[16rem]" style={{ marginLeft: offset ? `calc(50% - 8rem + ${offset}px)` : undefined }}>
      <div className="relative aspect-[9/14] w-full select-none" style={{ touchAction: "pan-y" }}>
        {cards.map((card, i) => {
          const pos = (i - top + n) % n;
          const isTop = pos === 0;
          const hidden = pos > 3;
          let transform: string;
          let opacity = 1;
          if (isTop) {
            const x = flying ? flying * 360 : dx;
            transform = `translate(${x}px, ${flying ? -30 : 0}px) rotate(${x / 18}deg)`;
            if (flying) opacity = 0;
          } else {
            const tilt = TILT[pos % TILT.length];
            transform = `translate(${pos * 9 * (pos % 2 ? 1 : -1)}px, ${pos * 11}px) rotate(${tilt}deg) scale(${1 - pos * 0.045})`;
            if (hidden) opacity = 0;
          }
          return (
            <div
              key={i}
              onPointerDown={isTop ? onDown : undefined}
              onPointerMove={isTop ? onMove : undefined}
              onPointerUp={isTop ? onUp : undefined}
              onPointerCancel={isTop ? onUp : undefined}
              className={`absolute inset-0 ${isTop && n > 1 ? "cursor-grab active:cursor-grabbing" : ""}`}
              style={{
                transform,
                opacity,
                zIndex: n - pos,
                transition: dragging && isTop && !flying ? "none" : "transform 0.35s cubic-bezier(0.2,0.8,0.3,1), opacity 0.3s",
              }}
            >
              <Card card={card} />
            </div>
          );
        })}
      </div>
      {n > 1 && <p className="mt-9 text-center font-hand text-xl text-cream/60">Swipe or tap · {top + 1}/{n}</p>}
    </div>
  );
}
