/** A tiny fireworks engine. It draws on a canvas and stops by itself when nothing is left to draw. */
type Particle = {
  x: number; y: number; vx: number; vy: number; life: number; age: number; hue: number; size: number;
};

const PALETTE = [42, 340, 12, 190, 280];

export class Fireworks {
  private particles: Particle[] = [];
  private frame = 0;
  private last = 0;

  constructor(private canvas: HTMLCanvasElement) {}

  resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = this.canvas.clientWidth * ratio;
    this.canvas.height = this.canvas.clientHeight * ratio;
    this.canvas.getContext("2d")?.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  /** x and y are fractions of the canvas (0 to 1). */
  burst(x = Math.random() * 0.8 + 0.1, y = Math.random() * 0.4 + 0.15, count = 70) {
    const px = x * this.canvas.clientWidth;
    const py = y * this.canvas.clientHeight;
    const hue = PALETTE[Math.floor(Math.random() * PALETTE.length)];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.2;
      const speed = 1.2 + Math.random() * 3.2;
      this.particles.push({
        x: px, y: py, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
        life: 70 + Math.random() * 40, age: 0, hue: hue + Math.random() * 30 - 15, size: 1.2 + Math.random() * 1.6,
      });
    }
    this.start();
  }

  /** Several bursts one after another. */
  show(times = 5, gap = 280) {
    for (let i = 0; i < times; i++) setTimeout(() => this.burst(), i * gap);
  }

  destroy() {
    cancelAnimationFrame(this.frame);
    this.frame = 0;
    this.particles = [];
  }

  private start() {
    if (this.frame) return;
    this.last = performance.now();
    this.frame = requestAnimationFrame(this.tick);
  }

  private tick = (now: number) => {
    const ctx = this.canvas.getContext("2d");
    if (!ctx) return;
    const step = Math.min(2, (now - this.last) / 16.67);
    this.last = now;
    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = "rgba(0,0,0,0.22)";
    ctx.fillRect(0, 0, this.canvas.clientWidth, this.canvas.clientHeight);
    ctx.globalCompositeOperation = "lighter";
    this.particles = this.particles.filter((p) => p.age < p.life);
    for (const p of this.particles) {
      p.age += step;
      p.vy += 0.035 * step;
      p.vx *= 0.985;
      p.x += p.vx * step;
      p.y += p.vy * step;
      const fade = 1 - p.age / p.life;
      ctx.beginPath();
      ctx.fillStyle = `hsla(${p.hue}, 100%, 65%, ${fade})`;
      ctx.arc(p.x, p.y, p.size * fade + 0.4, 0, Math.PI * 2);
      ctx.fill();
    }
    if (this.particles.length) {
      this.frame = requestAnimationFrame(this.tick);
    } else {
      this.frame = 0;
      ctx.clearRect(0, 0, this.canvas.clientWidth, this.canvas.clientHeight);
    }
  };
}
