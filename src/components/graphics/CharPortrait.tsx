"use client";

import { useEffect, useRef } from "react";
import { gridToCells, heartGrid, sampleImage, shuffled, type LumaGrid } from "@/lib/charPortrait";

const CELL_ASPECT = 0.55;

function loadGrid(src: string | undefined, cols: number): Promise<LumaGrid> {
  if (!src) return Promise.resolve(heartGrid(cols));
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => {
      try { resolve(image.naturalWidth ? sampleImage(image, cols) : heartGrid(cols)); } catch { resolve(heartGrid(cols)); }
    };
    // No photo yet: a heart made of the same letters.
    image.onerror = () => resolve(heartGrid(cols));
    image.src = src;
  });
}

type Props = { src?: string; text: string; cols?: number; duration?: number; className?: string; label: string };

/** Draws a picture out of the letters of [text]. Falls back to a heart when the photo is missing. */
export function CharPortrait({ src, text, cols = 64, duration = 3200, className = "", label }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let cancelled = false;
    let frame = 0;

    const run = async () => {
      const grid = await loadGrid(src, cols);
      if (cancelled) return;
      const cells = shuffled(gridToCells(grid, text));
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth;
      const cell = width / grid.cols;
      const height = (grid.rows * cell) / CELL_ASPECT;
      canvas.style.height = `${height}px`;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const family = `"Fraunces Variable"`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const draw = (from: number, to: number) => {
        for (let i = from; i < to; i++) {
          const c = cells[i];
          ctx.font = `700 ${cell * 1.45 * c.size}px ${family}, Georgia, serif`;
          ctx.fillStyle = `hsla(${(345 + c.warm * 57) % 360}, 95%, ${55 + c.warm * 22}%, ${c.alpha})`;
          ctx.fillText(c.ch, (c.x + 0.5) * cell, (c.y + 0.5) * (cell / CELL_ASPECT));
        }
      };

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) { draw(0, cells.length); return; }
      const begin = performance.now();
      let done = 0;
      const tick = (now: number) => {
        const t = Math.min(1, Math.max(0, (now - begin) / duration));
        const target = Math.floor(cells.length * (1 - (1 - t) ** 3));
        draw(done, target);
        done = target;
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    void run();
    return () => { cancelled = true; cancelAnimationFrame(frame); };
  }, [src, text, cols, duration]);

  return <canvas ref={ref} role="img" aria-label={label} className={`block w-full ${className}`} />;
}
