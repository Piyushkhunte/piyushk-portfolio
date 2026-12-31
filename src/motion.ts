import { createGalaxy } from './scene';

const root = document.documentElement;
const motion = document.querySelector<HTMLButtonElement>('#motion')!;
const preference = matchMedia('(prefers-reduced-motion: reduce)');
const hero = document.querySelector<HTMLElement>('.hero')!;
const galaxy = createGalaxy(document.querySelector<HTMLCanvasElement>('#stars')!, hero);
const field = document.querySelector<HTMLCanvasElement>('#particles')!;

const ribbon = document.querySelector<HTMLElement>('.marquee')!;
const cursor = { x: -400, y: -400 };
let enabled = !preference.matches;
try {
  const stored = localStorage.getItem('pk-motion');
  if (stored) enabled = stored === 'play';
} catch {}

const ctx = field.getContext('2d')!;
let fw = 1,
  fh = 1,
  t = 0,
  previous = 0,
  frame = 0;
let heroOn = false,
  fieldOn = false,
  marqueeOn = false;
function measure() {
  galaxy.resize();
  fw = field.clientWidth;
  fh = field.clientHeight;
  const d = Math.min(devicePixelRatio || 1, 1.6);
  field.width = Math.floor(fw * d);
  field.height = Math.floor(fh * d);
  ctx.setTransform(d, 0, 0, d, 0, 0);
  refresh();
}
// Deterministic seeds keep the resting layout stable when animations are off.
let seed = 92;
const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const stars = Array.from({ length: 236 }, () => ({
  x: random(),
  y: random(),
  phase: random() * 6.28,
  size: random(),
}));
const section = field.closest('section')!;
section.addEventListener(
  'pointermove',
  (e) => {
    const box = field.getBoundingClientRect();
    cursor.x = e.clientX - box.left;
    cursor.y = e.clientY - box.top;
  },
  { passive: true },
);
section.addEventListener('pointerleave', () => {
  cursor.x = cursor.y = -400;
});
function drawField() {
  ctx.clearRect(0, 0, fw, fh);
  const count = Math.min(236, Math.ceil(fw * 0.15));
  const threshold = Math.max(44, Math.min(88, fw * 0.086));
  const points = stars.slice(0, count).map((s, i) => {
    const u = (s.x + t * 0.012) % 1;
    const x = u * fw;
    const mid =
      fh * (0.35 + 0.135 * Math.sin(u * 8 + t * 0.54) + 0.054 * Math.sin(u * 16 - t * 0.4));
    const y =
      i % 6 === 0
        ? s.y * fh
        : mid +
          (s.y - 0.5) * fh * (0.27 + 0.09 * Math.cos(u * 15 + t * 0.7)) +
          Math.sin(s.phase + t * 0.75) * 14;
    const d = Math.hypot(x - cursor.x, y - cursor.y);
    const k = Math.max(0, 1 - d / 168);
    return {
      x: x + (x - cursor.x) * k * 0.64,
      y: y + (y - cursor.y) * k * 0.64,
      s: s.size + 0.13 * Math.sin(t + s.phase),
      k,
    };
  });
  ctx.globalCompositeOperation = 'lighter';
  ctx.lineWidth = 0.8;
  for (let i = 0; i < count; i++) {
    const p = points[i];
    for (let j = i + 1; j < count; j++) {
      const b = points[j],
        d2 = (b.x - p.x) ** 2 + (b.y - p.y) ** 2;
      if (d2 > threshold ** 2) continue;
      ctx.strokeStyle =
        'rgba(38,143,255,' + (1 - d2 / (threshold * threshold)) * (0.32 + 0.6 * p.k) + ')';
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }
    const r = 0.56 + p.s * 1.4 + p.k * 1.6;
    const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 5);
    glow.addColorStop(0, '#127eff99');
    glow.addColorStop(1, '#1361fb00');
    ctx.fillStyle = glow;
    ctx.fillRect(p.x - r * 5, p.y - r * 5, r * 10, r * 10);
    ctx.fillStyle = 'rgba(112,202,255,' + (0.4 + p.s * 0.48) + ')';
    ctx.beginPath();
    ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
    ctx.fill();
  }
}
function animate(now: number) {
  frame = 0;
  if (!enabled || document.hidden || !(heroOn || fieldOn)) return;
  frame = requestAnimationFrame(animate);
  const elapsed = Math.min(64, now - previous);
  if (elapsed < 1000 / 64) return;
  previous = now;
  t += elapsed / 1000;
  if (heroOn) galaxy.draw(elapsed / 1000);
  if (fieldOn) drawField();
}
function refresh() {
  if (heroOn) galaxy.draw(0);
  if (fieldOn) drawField();
  ribbon.classList.toggle('moving', enabled && marqueeOn && !document.hidden);
  if (!frame) frame = requestAnimationFrame(animate);
}
function setMotion(on: boolean) {
  enabled = on;
  const label = enabled ? 'Pause animation' : 'Play animation';
  motion.title = label;
  motion.setAttribute('aria-label', label);
  root.classList.toggle('paused', !enabled);
  galaxy.setPaused(!enabled);
  refresh();
}
motion.onclick = () => {
  setMotion(!enabled);
  try {
    localStorage.setItem('pk-motion', enabled ? 'play' : 'pause');
  } catch {}
};
preference.addEventListener('change', (e) => setMotion(!e.matches));
document.addEventListener('visibilitychange', refresh);
document.querySelector('#theme')!.addEventListener('click', refresh);
const watch = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.target === hero) heroOn = entry.isIntersecting;
    if (entry.target === field) fieldOn = entry.isIntersecting;
    if (entry.target === ribbon) marqueeOn = entry.isIntersecting;
  }
  refresh();
});
document.querySelector<HTMLButtonElement>('#replay')!.onclick = () => {
  galaxy.reset();
  setMotion(true);
};
measure();
if (enabled) galaxy.reset();
setMotion(enabled);
const resize = new ResizeObserver(measure);
resize.observe(hero);
resize.observe(field);
[hero, ribbon, field].forEach((el) => watch.observe(el));
