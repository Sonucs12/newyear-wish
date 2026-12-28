"use client";

import { useEffect, useRef } from "react";
import { gridToCells, nameGrid, sampleImage, type LumaGrid } from "@/lib/charPortrait";

const CELL_ASPECT = 0.55;

type Loaded = { grid: LumaGrid; photo: boolean };

function load(src: string | undefined, name: string, cols: number, rows: number): Promise<Loaded> {
  const fallback = (): Loaded => ({ grid: nameGrid(name, cols, rows), photo: false });
  if (!src) return Promise.resolve(fallback());
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => {
      try {
        resolve(image.naturalWidth ? { grid: sampleImage(image, cols, rows), photo: true } : fallback());
      } catch { resolve(fallback()); }
    };
    image.onerror = () => resolve(fallback());
    image.src = src;
  });
}

type Props = {
  src?: string;
  text: string;
  duration?: number;
  className?: string;
  label: string;
  /** Called once it is known whether her photo or the name fallback is shown. */
  onKind?: (photo: boolean) => void;
};

/** Draws a picture out of the letters of [text], filling the whole box it is placed in. */
export function CharPortrait({ src, text, duration = 4600, className = "", label, onKind }: Props) {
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
      const cellW = Math.min(11, Math.max(6, width / 52));
      const cellH = cellW / CELL_ASPECT;
      const cols = Math.ceil(width / cellW);
      const rows = Math.ceil(height / cellH);
      const { grid, photo } = await load(src, text, cols, rows);
      if (cancelled) return;
      onKind?.(photo);
      const raw = gridToCells(grid, text);
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      // Every letter is drawn from a small cached picture of itself, so thousands can move at once.
      const sprites = new Map<string, HTMLCanvasElement>();
      const sprite = (ch: string, sizeStep: number, warmStep: number) => {
        const key = `${ch}${sizeStep}${warmStep}`;
        let img = sprites.get(key);
        if (!img) {
          const size = cellW * 1.45 * (0.55 + (sizeStep / 5) * 0.75);
          const box = Math.ceil(size * 1.5 * ratio);
          img = document.createElement("canvas");
          img.width = img.height = box;
          const g = img.getContext("2d");
          if (g) {
            const warm = warmStep / 7;
            g.font = `700 ${size * ratio}px "Fraunces Variable", Georgia, serif`;
            g.textAlign = "center";
            g.textBaseline = "middle";
            g.fillStyle = `hsl(${(345 + warm * 57) % 360}, 95%, ${55 + warm * 22}%)`;
            g.fillText(ch, box / 2, box / 2);
          }
          sprites.set(key, img);
        }
        return img;
      };

      // Each letter starts somewhere random, in or outside the screen, and floats to its place.
      const rand = (seed: number) => { const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
      const cells = raw.map((c, i) => ({
        img: sprite(c.ch, Math.round(((c.size - 0.55) / 0.75) * 5), Math.round(c.warm * 7)),
        alpha: c.alpha,
        tx: (c.x + 0.5) * cellW,
        ty: (c.y + 0.5) * cellH,
        sx: (rand(i + 1) * 1.6 - 0.3) * width,
        sy: (rand(i + 2) * 1.6 - 0.3) * height,
        spin: (rand(i + 3) - 0.5) * 9,
        delay: rand(i + 4) * 0.45,
        drift: 10 + rand(i + 5) * 26,
        phase: rand(i + 6) * 6.28,
      }));

      const paint = (t: number) => {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (const c of cells) {
          const p = Math.min(1, Math.max(0, (t - c.delay) / 0.55));
          if (p === 0) continue;
          const e = 1 - (1 - p) ** 3;
          const loose = 1 - e;
          const x = c.sx + (c.tx - c.sx) * e + Math.sin(t * 9 + c.phase) * c.drift * loose;
          const y = c.sy + (c.ty - c.sy) * e + Math.cos(t * 8 + c.phase) * c.drift * loose;
          const angle = c.spin * loose;
          const cos = Math.cos(angle) * ratio, sin = Math.sin(angle) * ratio;
          ctx.setTransform(cos, sin, -sin, cos, x * ratio, y * ratio);
          ctx.globalAlpha = c.alpha * Math.min(1, p * 3);
          const w = c.img.width / ratio;
          ctx.drawImage(c.img, -w / 2, -w / 2, w, w);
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
  }, [src, text, duration]);

  return <canvas ref={ref} role="img" aria-label={label} className={`absolute inset-0 h-full w-full ${className}`} />;
}
