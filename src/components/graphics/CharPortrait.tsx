"use client";

import { useEffect, useRef } from "react";
import { gridToCells, nameGrid, sampleImage } from "@/lib/charPortrait";

const CELL_ASPECT = 0.55;

function loadImage(src: string | undefined): Promise<HTMLImageElement | null> {
  if (!src) return Promise.resolve(null);
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => resolve(image.naturalWidth ? image : null);
    image.onerror = () => resolve(null);
    image.src = src;
  });
}

type Props = {
  src?: string;
  text: string;
  duration?: number;
  /** Space kept free above and below the picture, in px, for the title and the caption. */
  padTop?: number;
  padBottom?: number;
  className?: string;
  label: string;
  /** Called once it is known whether her photo or the name fallback is shown. */
  onKind?: (photo: boolean) => void;
};

/** Draws a picture out of the letters of [text], filling the whole box it is placed in. */
export function CharPortrait({ src, text, duration = 4600, className = "", label, onKind, padTop = 0, padBottom = 0 }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let cancelled = false;
    let frame = 0;

    const run = async () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;
      const image = await loadImage(src);
      if (cancelled) return;
      onKind?.(Boolean(image));
      // The whole picture is shown (never cropped), centred in the free space. Letters fly in from the whole screen.
      const aspect = image ? image.naturalWidth / image.naturalHeight : 0.75;
      const availW = width - 32;
      const availH = Math.max(120, height - padTop - padBottom);
      const boxW = Math.min(availW, availH * aspect);
      const boxH = boxW / aspect;
      const left = (width - boxW) / 2;
      const top = padTop + (availH - boxH) / 2;
      const cellW = Math.min(6, Math.max(3.8, boxW / 90));
      const cellH = cellW / CELL_ASPECT;
      const cols = Math.max(1, Math.round(boxW / cellW));
      const rows = Math.max(1, Math.round(boxH / cellH));
      const grid = image ? sampleImage(image, cols, rows) : nameGrid(text, cols, rows);
      const raw = gridToCells(grid, text);
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      // Make sure the real font is loaded before any letter is drawn.
      try { await document.fonts.load('700 20px "Fraunces Variable"'); } catch { /* the serif fallback is fine */ }
      if (cancelled) return;

      // Each letter starts somewhere random, in or outside the screen, and floats to its place.
      const rand = (seed: number) => { const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
      const cells = raw.map((c, i) => ({
        ch: c.ch,
        font: `700 ${(cellW * 1.3 * c.size).toFixed(1)}px "Fraunces Variable", Georgia, serif`,
        color: `hsl(${(345 + c.warm * 57) % 360}, 95%, ${55 + c.warm * 22}%)`,
        alpha: c.alpha,
        tx: left + (c.x + 0.5) * (boxW / cols),
        ty: top + (c.y + 0.5) * (boxH / rows),
        sx: (rand(i + 1) * 1.6 - 0.3) * width,
        sy: (rand(i + 2) * 1.6 - 0.3) * height,
        spin: (rand(i + 3) - 0.5) * 9,
        delay: rand(i + 4) * 0.45,
        drift: 10 + rand(i + 5) * 26,
        phase: rand(i + 6) * 6.28,
      }));
      // Same style next to each other, so the font and colour change as rarely as possible.
      cells.sort((p, q) => (p.font === q.font ? (p.color < q.color ? -1 : p.color > q.color ? 1 : 0) : p.font < q.font ? -1 : 1));

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const paint = (t: number) => {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        let font = "", color = "";
        for (const c of cells) {
          const p = Math.min(1, Math.max(0, (t - c.delay) / 0.55));
          if (p === 0) continue;
          if (c.font !== font) { ctx.font = font = c.font; }
          if (c.color !== color) { ctx.fillStyle = color = c.color; }
          ctx.globalAlpha = c.alpha * Math.min(1, p * 3);
          if (p === 1) {
            ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
            ctx.fillText(c.ch, c.tx, c.ty);
            continue;
          }
          const e = 1 - (1 - p) ** 3;
          const loose = 1 - e;
          const x = c.sx + (c.tx - c.sx) * e + Math.sin(t * 9 + c.phase) * c.drift * loose;
          const y = c.sy + (c.ty - c.sy) * e + Math.cos(t * 8 + c.phase) * c.drift * loose;
          const angle = c.spin * loose;
          const cos = Math.cos(angle) * ratio, sin = Math.sin(angle) * ratio;
          ctx.setTransform(cos, sin, -sin, cos, x * ratio, y * ratio);
          ctx.fillText(c.ch, 0, 0);
        }
        ctx.globalAlpha = 1;
      };

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { paint(1); return; }
      const begin = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, Math.max(0, (now - begin) / duration));
        paint(t);
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    void run();
    return () => { cancelled = true; cancelAnimationFrame(frame); };
    // onKind is intentionally not a dependency: the drawing must run once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src, text, duration, padTop, padBottom]);

  return <canvas ref={ref} role="img" aria-label={label} className={`absolute inset-0 h-full w-full ${className}`} />;
}
