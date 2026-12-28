"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { usePersistentState } from "@/hooks/usePersistentState";
import { whatsappLink } from "@/lib/share";
import { wish } from "@/config/wish";

export function Reply({ onPick }: { onPick: () => void }) {
  const [picked, setPicked] = usePersistentState<string | null>("nyw-reply", null);
  const [note, setNote] = useState("");
  const option = wish.reply.options.find((o) => o.id === picked);

  const message = [
    `Hi ${wish.from.name}, I opened your New Year wish ${option ? option.emoji : "💛"}`,
    option ? `"${option.label}"` : "",
    note.trim(),
  ].filter(Boolean).join("\n");

  return (
    <section className="px-6 py-16">
      <SectionHeading>{wish.reply.heading}</SectionHeading>
      <Reveal className="mx-auto mt-8 max-w-md text-center">
        <p className="font-hand text-2xl text-cream/70">{wish.reply.note}</p>
        <div className="mt-6 grid grid-cols-2 gap-3">
          {wish.reply.options.map((o) => (
            <button
              key={o.id}
              type="button"
              aria-pressed={picked === o.id}
              onClick={() => { setPicked(o.id); onPick(); }}
              className={`flex flex-col items-center gap-2 rounded-3xl px-3 py-5 text-sm font-medium transition duration-300 active:scale-95 ${picked === o.id ? "bg-gradient-to-br from-gold/90 to-rose/90 text-night-1 shadow-[0_0_30px_rgba(246,198,103,0.4)]" : "bg-white/8 text-cream ring-1 ring-white/15 hover:bg-white/12"}`}
            >
              <span className="text-3xl" aria-hidden>{o.emoji}</span>
              {o.label}
            </button>
          ))}
        </div>

        <div className="mt-6 min-h-20" aria-live="polite">
          {option && <p key={option.id} className="pop font-hand text-3xl leading-9 text-gold">{option.answer}</p>}
        </div>

        {option && (
          <div className="mt-2 space-y-4">
            <label className="block text-left text-sm text-cream/70" htmlFor="note">{wish.reply.writeBack}</label>
            <textarea
              id="note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={3}
              maxLength={300}
              className="w-full resize-none rounded-2xl bg-white/8 p-4 font-hand text-2xl text-cream ring-1 ring-white/20 outline-none placeholder:text-cream/30 focus:ring-gold"
              placeholder="..."
            />
            <Button
              onClick={() => window.open(whatsappLink(wish.from.replyPhone, message), "_blank", "noopener")}
              className="w-full"
            >
              {wish.reply.send} 💬
            </Button>
          </div>
        )}
      </Reveal>
    </section>
  );
}
