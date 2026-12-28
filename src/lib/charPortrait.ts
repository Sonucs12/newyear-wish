/**
 * Turns a picture into a grid of letters. Bright parts get bigger, brighter letters,
 * so the face appears out of the letters of a name.
 */
export type Cell = { x: number; y: number; ch: string; size: number; alpha: number; warm: number };

export type LumaGrid = { cols: number; rows: number; luma: Float32Array };

/** Letters are about twice as tall as they are wide. */
const CELL_ASPECT = 0.55;

export function sampleImage(image: HTMLImageElement, cols: number): LumaGrid {
  const rows = Math.max(1, Math.round((cols * image.naturalHeight * CELL_ASPECT) / image.naturalWidth));
  const canvas = document.createElement("canvas");
  canvas.width = cols;
  canvas.height = rows;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) throw new Error("Canvas is not available");
  ctx.drawImage(image, 0, 0, cols, rows);
  const { data } = ctx.getImageData(0, 0, cols, rows);
  const luma = new Float32Array(cols * rows);
  for (let i = 0; i < luma.length; i++) {
    const r = data[i * 4], g = data[i * 4 + 1], b = data[i * 4 + 2];
    luma[i] = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  }
  return { cols, rows, luma: stretchContrast(luma) };
}

/** A heart made of letters, used until a photo is added. */
export function heartGrid(cols: number): LumaGrid {
  const rows = Math.round(cols * 0.85 * CELL_ASPECT * 1.6);
  const luma = new Float32Array(cols * rows);
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const x = ((col + 0.5) / cols - 0.5) * 3;
      const y = (0.5 - (row + 0.5) / rows) * 3 + 0.25;
      const f = (x * x + y * y - 1) ** 3 - x * x * y ** 3;
      luma[row * cols + col] = f <= 0 ? 0.55 + Math.min(0.45, -f * 2.2) : 0;
    }
  }
  return { cols, rows, luma };
}

function stretchContrast(values: Float32Array): Float32Array {
  const sorted = Float32Array.from(values).sort();
  const low = sorted[Math.floor(sorted.length * 0.04)];
  const high = sorted[Math.floor(sorted.length * 0.96)];
  const span = Math.max(0.05, high - low);
  return values.map((v) => Math.min(1, Math.max(0, (v - low) / span)));
}

export function gridToCells(grid: LumaGrid, text: string): Cell[] {
  const letters = text.replace(/\s+/g, "").toUpperCase() || "LOVE";
  const cells: Cell[] = [];
  let next = 0;
  for (let row = 0; row < grid.rows; row++) {
    for (let col = 0; col < grid.cols; col++) {
      const light = grid.luma[row * grid.cols + col];
      if (light < 0.12) continue;
      cells.push({
        x: col,
        y: row,
        ch: letters[next++ % letters.length],
        size: 0.55 + light * 0.75,
        alpha: 0.25 + light * 0.75,
        warm: light,
      });
    }
  }
  return cells;
}

/** A stable shuffle, so the letters appear in a sparkling order. */
export function shuffled<T>(items: T[], seed = 7): T[] {
  const copy = items.slice();
  let state = seed;
  const random = () => ((state = (state * 1664525 + 1013904223) % 4294967296) / 4294967296);
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
