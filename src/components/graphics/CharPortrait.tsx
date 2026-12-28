"use client";

import { useEffect, useRef } from "react";
import { gridToCells, nameGrid, sampleImage, shuffled, type LumaGrid } from "@/lib/charPortrait";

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
export function CharPortrait({ src, text, duration = 3600, className = "", label, onKind }: Props) {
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
      const cells = shuffled(gridToCells(grid, text));
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const draw = (from: number, to: number) => {
        for (let i = from; i < to; i++) {
          const c = cells[i];
          ctx.font = `700 ${cellW * 1.45 * c.size}px "Fraunces Variable", Georgia, serif`;
          ctx.fillStyle = `hsla(${(345 + c.warm * 57) % 360}, 95%, ${55 + c.warm * 22}%, ${c.alpha})`;
          ctx.fillText(c.ch, (c.x + 0.5) * cellW, (c.y + 0.5) * cellH);
        }
      };

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { draw(0, cells.length); return; }
      const begin = performance.now();
      let done = 0;
      const tick = (now: number) => {
        const t = Math.min(1, Math.max(0, (now - begin) / duration));
        const target = Math.floor(cells.length * (1 - (1 - t) ** 3));
        draw(done, target);
        done = Math.max(done, target);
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
