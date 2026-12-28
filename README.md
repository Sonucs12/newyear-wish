# New Year Wish

A New Year surprise site for a friend. Next.js, TypeScript, Tailwind, Firebase (Firestore).

## Where to edit the text

Everything she reads is in `src/content/`. No component needs to be touched.

| File | What it holds |
| --- | --- |
| `wish.ts` | her name and photo, your name, gate, letter, lantern wishes, closing |
| `memories.ts` | the road: each stop has a floating stack of WhatsApp cards |
| `goals.ts` | the 2027 wishes for her life (add or remove items) |
| `questions.ts` | the questions and answer buttons she answers |

## Her photo

Put a clear face photo at `public/her.jpg`. It is drawn full screen from the letters of her name.
Without a photo, her name is drawn instead.

## WhatsApp screenshots

Put your screenshots in `public/memories/` and set `image: "/memories/first-message.jpg"` on a card in `memories.ts`.
If a picture is missing, the card shows the chat bubbles written in `lines`.

## Saving her answers (Firebase)

1. Copy `.env.example` to `.env.local` and fill the values from Firebase console, Project settings.
2. In Firebase console create a Firestore database, then paste `firestore.rules` into Firestore, Rules, and publish.
3. Open `/responses` on the site and enter the PIN (`NEXT_PUBLIC_RESPONSES_PIN`) to see who opened it, her answers and her message, live.

On Vercel, add the same variables in Project Settings, Environment Variables, then redeploy.
The PIN only hides the page. Keep the `/responses` link to yourself.

## Run

```bash
npm install
npm run dev
```
