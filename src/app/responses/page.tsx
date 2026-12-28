"use client";

import { collection, onSnapshot, orderBy, query, type Timestamp } from "firebase/firestore";
import { useEffect, useState } from "react";
import { database, firebaseReady } from "@/lib/firebase";

type Row = {
  id: string;
  name?: string;
  openedAt?: Timestamp;
  updatedAt?: Timestamp;
  message?: string;
  messageAt?: Timestamp;
  device?: string;
  answers?: Record<string, { question: string; answer: string; at: number }>;
};

const PIN = process.env.NEXT_PUBLIC_RESPONSES_PIN;
const when = (t?: Timestamp) => (t ? t.toDate().toLocaleString([], { dateStyle: "medium", timeStyle: "short" }) : "");

function Responses() {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const db = database();
    if (!db) return;
    return onSnapshot(
      query(collection(db, "responses"), orderBy("updatedAt", "desc")),
      (snap) => setRows(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Row, "id">) }))),
      (e) => setError(e.message),
    );
  }, []);

  if (!firebaseReady) return <p className="text-cream/70">Firebase keys are not set. Add them to .env.local.</p>;
  if (error) return <p className="text-rose">Could not read responses: {error}</p>;
  if (!rows) return <p className="text-cream/60">Loading...</p>;
  if (!rows.length) return <p className="text-cream/60">No one has opened it yet. This page updates live.</p>;

  return (
    <ul className="space-y-5">
      {rows.map((r) => (
        <li key={r.id} className="rounded-3xl bg-white/8 p-5 ring-1 ring-white/15">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-serif text-xl text-gold">{r.name ?? "Visitor"}</h2>
            <span className="text-xs text-cream/50">{r.openedAt ? `Opened ${when(r.openedAt)}` : `Last seen ${when(r.updatedAt)}`}</span>
          </div>
          <dl className="mt-4 space-y-3">
            {Object.entries(r.answers ?? {}).map(([id, a]) => (
              <div key={id}>
                <dt className="text-sm text-cream/60">{a.question}</dt>
                <dd className="font-medium text-cream">{a.answer}</dd>
              </div>
            ))}
          </dl>
          {r.message && (
            <blockquote className="mt-4 rounded-2xl bg-night-1/70 p-4 font-hand text-2xl leading-8 text-cream">
              {r.message}
              <footer className="mt-2 font-sans text-xs text-cream/40">{when(r.messageAt)}</footer>
            </blockquote>
          )}
          {!Object.keys(r.answers ?? {}).length && !r.message && <p className="mt-3 text-sm text-cream/50">Opened the page, no answers yet.</p>}
          {r.device && <p className="mt-4 truncate text-[11px] text-cream/30">{r.device}</p>}
        </li>
      ))}
    </ul>
  );
}

export default function ResponsesPage() {
  const [pin, setPin] = useState("");
  const [ok, setOk] = useState(false);

  return (
    <main className="mx-auto min-h-svh max-w-xl px-5 py-12">
      <h1 className="font-serif text-3xl text-cream">Her responses</h1>
      <div className="mt-8">
        {ok ? (
          <Responses />
        ) : !PIN ? (
          <p className="text-cream/70">Set NEXT_PUBLIC_RESPONSES_PIN to use this page.</p>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (pin === PIN) setOk(true);
            }}
            className="flex gap-3"
          >
            <input
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              inputMode="numeric"
              type="password"
              placeholder="PIN"
              aria-label="PIN"
              className="min-h-12 flex-1 rounded-2xl bg-white/8 px-4 text-cream ring-1 ring-white/20 outline-none focus:ring-gold"
            />
            <button className="min-h-12 rounded-full bg-gradient-to-r from-gold to-rose px-7 font-semibold text-night-1">Open</button>
          </form>
        )}
      </div>
    </main>
  );
}
