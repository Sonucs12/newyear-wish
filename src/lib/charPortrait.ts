/**
 * Turns a picture into a grid of letters. Bright parts get bigger, brighter letters,
 * so the face appears out of the letters of a name.
 */
export type Cell = { x: number; y: number; ch: string; size: number; alpha: number; warm: number };

export type LumaGrid = { cols: number; rows: number; luma: Float32Array };

/** Letters are about twice as tall as they are wide. */
const CELL_ASPECT = 0.55;

/** Reads a picture into a cols x rows grid. The picture fills the whole grid (like CSS "cover"). */
export function sampleImage(image: HTMLImageElement, cols: number, rows: number): LumaGrid {
  const canvas = document.createElement("canvas");
  canvas.width = cols;
  canvas.height = rows;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) throw new Error("Canvas is not available");
  const wantRatio = (cols * CELL_ASPECT) / rows; // width / height of the screen area, in letter units
  const haveRatio = image.naturalWidth / image.naturalHeight;
  let sw = image.naturalWidth, sh = image.naturalHeight, sx = 0, sy = 0;
  if (haveRatio > wantRatio) { sw = sh * wantRatio; sx = (image.naturalWidth - sw) / 2; }
  else { sh = sw / wantRatio; sy = (image.naturalHeight - sh) * 0.3; } // keep the face, trim more from the bottom
  ctx.drawImage(image, sx, sy, sw, sh, 0, 0, cols, rows);
  const { data } = ctx.getImageData(0, 0, cols, rows);
  const luma = new Float32Array(cols * rows);
  for (let i = 0; i < luma.length; i++) {
    const r = data[i * 4], g = data[i * 4 + 1], b = data[i * 4 + 2];
    luma[i] = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  }
  // A light background would get the brightest letters and her face the dimmest. When the edges are
  // clearly lighter than the middle, flip the picture so she is the bright part.
  let edge = 0, edgeN = 0, mid = 0, midN = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const v = luma[r * cols + c];
      const onEdge = r < rows * 0.12 || c < cols * 0.12 || c >= cols * 0.88;
      const inMid = r > rows * 0.2 && r < rows * 0.7 && c > cols * 0.3 && c < cols * 0.7;
      if (onEdge) { edge += v; edgeN++; } else if (inMid) { mid += v; midN++; }
    }
  }
  if (edgeN && midN && edge / edgeN > mid / midN + 0.08) for (let i = 0; i < luma.length; i++) luma[i] = 1 - luma[i];
  return { cols, rows, luma: stretchContrast(luma) };
}

/** Used until a photo is added: her name, big, over a soft field of letters. */
export function nameGrid(name: string, cols: number, rows: number): LumaGrid {
  const scale = 4;
  const big = document.createElement("canvas");
  big.width = cols * scale;
  big.height = rows * scale;
  const ctx = big.getContext("2d");
  const luma = new Float32Array(cols * rows);
  if (ctx) {
    // Letters are tall cells, so squash the drawing to keep the text looking normal on screen.
    ctx.scale(1, CELL_ASPECT);
    const w = big.width, h = big.height / CELL_ASPECT;
    const gradient = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, Math.max(w, h) * 0.6);
    gradient.addColorStop(0, "rgba(255,255,255,0.3)");
    gradient.addColorStop(1, "rgba(255,255,255,0.08)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#fff";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    let size = h * 0.2;
    ctx.font = `700 ${size}px "Fraunces Variable", Georgia, serif`;
    size *= Math.min(1, (w * 0.86) / Math.max(1, ctx.measureText(name).width));
    ctx.font = `700 ${size}px "Fraunces Variable", Georgia, serif`;
    ctx.fillText(name, w / 2, h * 0.46);
    ctx.font = `600 ${size * 0.5}px "Fraunces Variable", Georgia, serif`;
    ctx.fillText("2027", w / 2, h * 0.46 + size * 0.85);
    const small = document.createElement("canvas");
    small.width = cols;
    small.height = rows;
    const sctx = small.getContext("2d", { willReadFrequently: true });
    if (sctx) {
      sctx.drawImage(big, 0, 0, cols, rows);
      const { data } = sctx.getImageData(0, 0, cols, rows);
      for (let i = 0; i < luma.length; i++) luma[i] = data[i * 4 + 3] / 255; // the drawing is white on transparent, so alpha is the brightness
    }
  }
  return { cols, rows, luma };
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
