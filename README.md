# New Year Wish

A small New Year surprise site for a friend. Next.js, TypeScript, Tailwind. All graphics are SVG or canvas.

## Edit the wish

All text is in one file: `src/config/wish.ts`.

- `friend.name` her name (the picture is drawn from its letters)
- `friend.photo` her photo path (default `/her.jpg`)
- `from.name` your name, `from.replyPhone` your WhatsApp number with country code (no `+`), so her reply buttons open WhatsApp
- letter, journey, wishes and closing text

## Add her photo

Put a clear face photo at `public/her.jpg` (square or portrait, face in the middle, plain light background works best).
Until the photo is there, a heart made of her name's letters is shown.

## Run

```bash
npm install
npm run dev
```

## Deploy

Import this repo in Vercel and deploy. No settings needed.
