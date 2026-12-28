import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { database } from "@/lib/firebase";
import { wish } from "@/content/wish";

const SESSION_KEY = "nyw-session";

/** One id per device, so her answers from one visit land in one record. */
export function sessionId(): string {
  try {
    const saved = window.localStorage.getItem(SESSION_KEY);
    if (saved) return saved;
    const fresh = crypto.randomUUID();
    window.localStorage.setItem(SESSION_KEY, fresh);
    return fresh;
  } catch {
    return "no-storage";
  }
}

export type Answer = { question: string; answer: string; at: number };
export type Patch = { opened?: boolean; answers?: Record<string, Answer>; message?: string };

/** Saves (merges) a part of her response. Resolves false when saving was not possible. */
export async function saveResponse(patch: Patch): Promise<boolean> {
  const db = database();
  if (!db) return false;
  try {
    const data: Record<string, unknown> = {
      name: wish.friend.name,
      updatedAt: serverTimestamp(),
      device: navigator.userAgent.slice(0, 140),
    };
    if (patch.opened) data.openedAt = serverTimestamp();
    if (patch.answers) data.answers = patch.answers;
    if (patch.message !== undefined) {
      data.message = patch.message.slice(0, 600);
      data.messageAt = serverTimestamp();
    }
    await setDoc(doc(db, "responses", sessionId()), data, { merge: true });
    return true;
  } catch (error) {
    console.warn("Could not save the response", error);
    return false;
  }
}
