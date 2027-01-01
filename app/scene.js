// The view in setup: a sound wave that wakes up. One number decides everything.
// At 0 it is a quiet, dark room. At 1 the voice fills it with warm daylight.
// design/prototype.html draws with this file too.
const paintScene = (() => {
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const css = (c, a = 1) => `rgba(${c.map(Math.round)},${a})`;
  // Top, middle and bottom of the room, its glow, and the bars of the wave.
  const light = [
    ["#120d0a", "#1e1510", "#2c1c11", "#8a4512", "#ffab2e"],
    ["#1b110a", "#38200f", "#6b380f", "#d9781c", "#ffc46b"],
    ["#fff8ee", "#ffeccd", "#ffd99c", "#ffffff", "#e07a12"],
  ].map((row) => row.map(hex));
  const layers = [
    { step: 24, wide: 12, tall: 1.25, pace: 1900, alpha: 0.1, seed: 40 },
    { step: 12, wide: 4, tall: 1, pace: 950, alpha: 0.34, seed: 7 },
  ];
  // `level` is a voice, from 0 to 1. Draws 720 by 600 units at `scale`.
  return (c, scale, up, time, level = 0) => {
    const half = up < 0.5 ? 0 : 1;
    const t = (up - half * 0.5) / 0.5;
    const [top, middle, bottom, glow, bar] = light[half].map((color, i) =>
      mix(color, light[half + 1][i], t),
    );
    c.setTransform(scale, 0, 0, scale, 0, 0);
    let g = c.createLinearGradient(0, 0, 0, 600);
    g.addColorStop(0, css(top));
    g.addColorStop(0.5, css(middle));
    g.addColorStop(1, css(bottom));
    c.fillStyle = g;
    c.fillRect(0, 0, 720, 600);
    const axis = 216;
    g = c.createRadialGradient(360, axis, 0, 360, axis, 420);
    g.addColorStop(0, css(glow, 0.5 + up * 0.2));
    g.addColorStop(1, css(glow, 0));
    c.fillStyle = g;
    c.fillRect(0, 0, 720, 600);
    for (const { step, wide, tall, pace, alpha, seed } of layers) {
      c.fillStyle = css(bar, alpha);
      c.beginPath();
      for (let x = step / 2; x < 720; x += step) {
        const edge = Math.sin((Math.PI * x) / 720) ** 1.6;
        const beat = noise(x / 37 + seed + time / pace);
        const rise = (34 + up * 130 + level * 90) * tall;
        const height = wide + edge * beat * rise * 2;
        c.roundRect(x - wide / 2, axis - height / 2, wide, height, wide / 2);
      }
      c.fill();
    }
  };
})();
class Scene {
  constructor(canvas) {
    this.canvas = canvas;
    this.height = this.target = 0;
    this.still = matchMedia("(prefers-reduced-motion: reduce)");
    this.last = 0;
    document.addEventListener("visibilitychange", () => this.run());
  }
  climb(to) {
    this.from = this.height;
    this.target = to;
    this.began = performance.now();
    this.run();
  }
  run() {
    if (this.frame || document.hidden) return;
    const step = (time) => {
      this.frame = null;
      if (document.hidden) return;
      // 30 frames a second is enough for a slow wave.
      if (time - this.last > 30) {
        this.last = time;
        const t = this.still.matches
          ? 1
          : Math.min(1, (time - (this.began ?? 0)) / 1400);
        const ease = 1 - (1 - t) ** 3;
        this.height =
          (this.from ?? 0) + (this.target - (this.from ?? 0)) * ease;
        this.draw(this.still.matches ? 52000 : time);
        if (this.still.matches) return;
      }
      this.frame = requestAnimationFrame(step);
    };
    this.frame = requestAnimationFrame(step);
  }
  draw(time) {
    const { canvas } = this;
    const ratio = Math.min(2, devicePixelRatio) || 1;
    const width = Math.round(720 * ratio);
    if (canvas.width !== width) {
      canvas.width = width;
      canvas.height = Math.round(596 * ratio);
    }
    paintScene(canvas.getContext("2d"), ratio, this.height, time);
  }
}
