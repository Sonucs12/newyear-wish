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
  const raw = new Float32Array(cols * rows);
  for (let i = 0; i < raw.length; i++) {
    const r = data[i * 4], g = data[i * 4 + 1], b = data[i * 4 + 2];
    raw[i] = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  }
  return { cols, rows, luma: portraitLuma(raw, cols, rows) };
}

/**
 * Makes a photo readable as letters: the plain background goes dark, she gets the bright letters,
 * and eyes, mouth and edges are sharpened.
 */
function portraitLuma(raw: Float32Array, cols: number, rows: number): Float32Array {
  // 1. Find the background colour from the top edge and upper sides (the bottom often holds clothes).
  const edge: number[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (r < rows * 0.3 && (r < rows * 0.06 || c < cols * 0.08 || c >= cols * 0.92)) edge.push(raw[r * cols + c]);
    }
  }
  edge.sort((x, y) => x - y);
  const bg = edge[Math.floor(edge.length / 2)] ?? 0;
  const spread = (edge[Math.floor(edge.length * 0.85)] ?? 0) - (edge[Math.floor(edge.length * 0.15)] ?? 0);
  const plain = spread < 0.22; // only cut the background out when it really is plain

  // 2. Sharpen at two scales: fine detail (eyes, mouth, nose) and larger shapes (hair, jaw).
  const boxBlur = (radius: number) => {
    const out = new Float32Array(raw.length);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        let sum = 0, n = 0;
        for (let dr = -radius; dr <= radius; dr++) {
          for (let dc = -radius; dc <= radius; dc++) {
            const rr = r + dr, cc = c + dc;
            if (rr < 0 || cc < 0 || rr >= rows || cc >= cols) continue;
            sum += raw[rr * cols + cc]; n++;
          }
        }
        out[r * cols + c] = sum / n;
      }
    }
    return out;
  };
  const fine = boxBlur(1), broad = boxBlur(4);
  const sharp = raw.map((v, i) => Math.min(1, Math.max(0, v + 2.6 * (v - fine[i]) + 1.1 * (v - broad[i]))));

  // 3. Subject mask: how different each cell is from the background.
  const mask = raw.map((v) => {
    if (!plain) return 1;
    const d = Math.abs(v - bg);
    const t = Math.min(1, Math.max(0, (d - 0.1) / 0.2));
    return t * t * (3 - 2 * t);
  });

  // 4. Stretch the subject's own tones to the full range, so the face is bright and the dark clothes stay dim.
  const tones: number[] = [];
  for (let i = 0; i < sharp.length; i++) if (mask[i] > 0.5) tones.push(sharp[i]);
  tones.sort((x, y) => x - y);
  const low = tones[Math.floor(tones.length * 0.03)] ?? 0;
  const high = tones[Math.floor(tones.length * 0.97)] ?? 1;
  const span = Math.max(0.05, high - low);
  return sharp.map((v, i) => {
    const tone = Math.min(1, Math.max(0, (v - low) / span)) ** 0.62;
    return mask[i] * (0.22 + 0.78 * tone);
  });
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
        size: 0.6 + light * 0.6,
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
