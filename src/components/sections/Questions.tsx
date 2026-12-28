"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { usePersistentState } from "@/hooks/usePersistentState";
import { messageStep, questions, questionsIntro } from "@/content/questions";
import { wish } from "@/content/wish";
import { saveResponse, type Answer } from "@/lib/responses";
import { whatsappLink } from "@/lib/share";

const now = () => Date.now();

type Status = "idle" | "sending" | "sent" | "failed";

/** The questions with buttons, one at a time, then a message box. Everything is saved to Firebase. */
export function Questions({ onPick }: { onPick: () => void }) {
  const [answers, setAnswers] = usePersistentState<Record<string, Answer>>("nyw-answers", {});
  const [sent, setSent] = usePersistentState<boolean>("nyw-sent", false);
  const firstOpen = questions.findIndex((q) => !answers[q.id]);
  const [step, setStep] = useState(firstOpen === -1 ? questions.length : firstOpen);
  const [note, setNote] = useState("");
  const [status, setStatus] = useState<Status>(sent ? "sent" : "idle");

  const question = questions[step];
  const current = question ? answers[question.id] : undefined;
  const option = question?.options.find((o) => o.label === current?.answer);

  const pick = (label: string) => {
    if (!question) return;
    const next = { ...answers, [question.id]: { question: question.text, answer: label, at: now() } };
    setAnswers(next);
    void saveResponse({ answers: { [question.id]: next[question.id] } });
    onPick();
  };

  const send = async () => {
    setStatus("sending");
    const ok = await saveResponse({ message: note.trim() });
    if (ok) { setSent(true); setStatus("sent"); onPick(); } else setStatus("failed");
  };

  const whatsapp = [
    `Hi ${wish.from.name}, I opened your New Year wish 💛`,
    ...Object.values(answers).map((a) => `${a.question} ${a.answer}`),
    note.trim(),
  ].filter(Boolean).join("\n");

  return (
    <section className="px-6 py-16">
      <SectionHeading kicker={questionsIntro.kicker}>{questionsIntro.heading}</SectionHeading>
      <Reveal className="mx-auto mt-8 max-w-md text-center">
        <p className="font-hand text-2xl text-cream/70">{questionsIntro.note}</p>

        {question ? (
          <div key={question.id} className="mt-6">
            <p className="text-xs uppercase tracking-widest text-cream/50">{step + 1} / {questions.length}</p>
            <h3 className="mt-2 font-serif text-2xl leading-snug text-cream">{question.text}</h3>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {question.options.map((o) => (
                <button
                  key={o.id}
                  type="button"
                  aria-pressed={current?.answer === o.label}
                  onClick={() => pick(o.label)}
                  className={`flex flex-col items-center justify-center gap-2 rounded-3xl px-3 py-5 text-sm font-medium transition duration-300 active:scale-95 ${current?.answer === o.label ? "bg-gradient-to-br from-gold/90 to-rose/90 text-night-1 shadow-[0_0_30px_rgba(246,198,103,0.4)]" : "bg-white/8 text-cream ring-1 ring-white/15 hover:bg-white/12"}`}
                >
                  {o.emoji && <span className="text-3xl" aria-hidden>{o.emoji}</span>}
                  {o.label}
                </button>
              ))}
            </div>
            <div className="mt-5 min-h-16" aria-live="polite">
              {option?.reply && <p key={option.id} className="pop font-hand text-3xl leading-9 text-gold">{option.reply}</p>}
            </div>
            {current && (
              <Button className="mt-2" onClick={() => setStep(step + 1)}>
                {step === questions.length - 1 ? questionsIntro.finish : questionsIntro.next}
              </Button>
            )}
          </div>
        ) : (
          <div className="mt-8 space-y-4 text-left">
            {status === "sent" ? (
              <p className="pop text-center font-hand text-3xl leading-9 text-gold">{messageStep.sent}</p>
            ) : (
              <>
                <label className="block text-sm text-cream/70" htmlFor="note">{messageStep.label}</label>
                <textarea
                  id="note"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  rows={4}
                  maxLength={600}
                  className="w-full resize-none rounded-2xl bg-white/8 p-4 font-hand text-2xl text-cream ring-1 ring-white/20 outline-none placeholder:text-cream/30 focus:ring-gold"
                  placeholder={messageStep.placeholder}
                />
                <Button onClick={send} disabled={status === "sending"} className="w-full">
                  {status === "sending" ? messageStep.sending : messageStep.send}
                </Button>
                {status === "failed" && <p className="text-center text-sm text-rose">{messageStep.retry}</p>}
              </>
            )}
            {wish.from.replyPhone && status === "sent" && (
              <Button variant="soft" className="w-full" onClick={() => window.open(whatsappLink(wish.from.replyPhone, whatsapp), "_blank", "noopener")}>
                Also tell me on WhatsApp 💬
              </Button>
            )}
            <button type="button" onClick={() => setStep(0)} className="mx-auto block text-sm text-cream/50 underline-offset-4 hover:underline">
              Change my answers
            </button>
          </div>
        )}
      </Reveal>
    </section>
  );
}
