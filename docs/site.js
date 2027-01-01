const $ = (id) => document.getElementById(id);
const still = matchMedia("(prefers-reduced-motion: reduce)");

// The voice across the top. It rises where the pointer is.
const canvas = $("voice");
const hash = (n) => {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return s - Math.floor(s);
};
const noise = (x) => {
  const i = Math.floor(x);
  const f = x - i;
  const u = f * f * (3 - 2 * f);
  return hash(i) * (1 - u) + hash(i + 1) * u;
};
let near = null;
function draw(time) {
  const { clientWidth: width, clientHeight: height } = canvas;
  const ratio = Math.min(2, devicePixelRatio || 1);
  if (canvas.width !== Math.round(width * ratio)) {
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
  }
  const c = canvas.getContext("2d");
  c.setTransform(ratio, 0, 0, ratio, 0, 0);
  c.clearRect(0, 0, width, height);
  const color = c.createLinearGradient(0, 0, width, 0);
  color.addColorStop(0, "#f0743a");
  color.addColorStop(0.5, "#ffab2e");
  color.addColorStop(1, "#ffc46b");
  c.fillStyle = color;
  c.beginPath();
  for (let x = 6; x < width; x += 12) {
    const edge = Math.sin((Math.PI * x) / width);
    const beat = noise(x / 41 + time / 1100) * noise(x / 13 + time / 700 + 50);
    const lift = near === null ? 0 : 0.35 * Math.exp(-(((x - near) / 90) ** 2));
    const tall = Math.min(height, 5 + edge * (beat + lift) * height);
    c.roundRect(x - 2.5, (height - tall) / 2, 5, tall, 2.5);
  }
  c.fill();
}
let frame;
let visible = true;
function run() {
  cancelAnimationFrame(frame);
  if (still.matches) return draw(52000);
  if (!visible || document.hidden) return;
  frame = requestAnimationFrame((time) => {
    draw(time + 52000);
    run();
  });
}
canvas.onpointermove = (event) => (near = event.offsetX);
canvas.onpointerleave = () => (near = null);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  run();
}).observe(canvas);
document.addEventListener("visibilitychange", run);
addEventListener("resize", run);
still.addEventListener("change", run);

// The sample screen. Each command starts from the same page.
const effects = {
  scroll: () => ($("paper").style.transform = "translateY(-120px)"),
  zoom: () => ($("paper").style.transform = "scale(1.25)"),
  label: () => ($("hello").hidden = false),
  open() {
    $("window-title").textContent = "Downloads";
    $("paper").hidden = true;
    $("files").hidden = false;
  },
};
const buttons = [...document.querySelectorAll("[data-do]")];
for (const button of buttons) {
  button.setAttribute("aria-pressed", "false");
  button.onclick = () => {
    for (const other of buttons)
      other.setAttribute("aria-pressed", String(other === button));
    $("window-title").textContent = "Trip notes";
    $("paper").hidden = false;
    $("paper").style.transform = "";
    $("files").hidden = $("hello").hidden = true;
    $("said").textContent = button.textContent;
    effects[button.dataset.do]();
  };
}
