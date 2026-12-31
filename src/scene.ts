// The spiral is built from two 3D splines. A particle has a fixed address
// on one arm and an independent, damped offset in screen space.
type Point = [number, number, number];
const TAU = Math.PI * 2;
const { sin, cos, exp, min, max, sqrt } = Math;
const clamp = (v: number, lo: number, hi: number) => min(hi, max(lo, v));

const outer: Point[] = [
  [0.49, -1.88, -0.09],
  [-0.3, -1.56, -0.01],
  [-0.74, -1.18, 0.08],
  [-0.94, -0.65, 0.15],
  [-0.91, -0.13, 0.1],
  [-0.66, 0.52, 0.01],
  [-0.16, 0.91, -0.07],
  [0.39, 0.91, -0.11],
  [0.81, 0.6, -0.14],
  [0.93, 0.15, -0.02],
  [0.79, -0.31, 0.06],
  [0.47, -0.64, 0.09],
  [0.06, -0.735, 0.05],
  [-0.28, -0.63, -0.01],
  [-0.48, -0.35, -0.07],
  [-0.49, -0.075, -0.04],
  [-0.35, 0.17, 0.04],
  [-0.12, 0.28, 0.1],
  [0.075, 0.22, 0.11],
  [0.16, 0.09, 0.03],
  [0.08, -0.05, -0.04],
  [0, 0, 0],
];
const inner: Point[] = [
  [1.03, -1.91, -0.17],
  [0.22, -1.58, -0.15],
  [-0.39, -1.27, -0.12],
  [-0.69, -0.86, -0.04],
  [-0.776, -0.36, 0.08],
  [-0.64, 0.135, 0.14],
  [-0.305, 0.5, 0.13],
  [0.126, 0.63, 0.05],
  [0.527, 0.49, -0.04],
  [0.751, 0.18, -0.09],
  [0.734, -0.181, -0.08],
  [0.575, -0.457, 0.01],
  [0.289, -0.584, 0.09],
  [-0.009, -0.565, 0.13],
  [-0.235, -0.42, 0.1],
  [-0.316, -0.2, 0.05],
  [-0.255, 0.016, -0.03],
  [-0.098, 0.116, -0.06],
  [0.057, 0.066, -0.02],
  [0, 0, 0],
];
const curl: Point[] = [
  [-0.81, -0.54, -0.04],
  [-0.715, -0.055, -0.09],
  [-0.54, 0.22, -0.09],
  [-0.23, 0.365, 0.04],
  [0.133, 0.379, 0.09],
  [0.412, 0.22, 0.11],
  [0.485, -0.05, 0.03],
  [0.368, -0.271, -0.04],
  [0.173, -0.334, -0.09],
  [0.009, -0.25, -0.095],
  [-0.06, -0.12, -0.03],
  [0, 0, 0],
];
function curve(points: Point[], u: number) {
  const f = u * (points.length - 1),
    i = Math.floor(f),
    t = f - i;
  const a = points[max(0, i - 1)],
    b = points[i],
    c = points[i + 1],
    d = points[min(i + 2, points.length - 1)];
  return b.map(
    (q, k) =>
      q +
      0.5 *
        t *
        (c[k] -
          a[k] +
          t * (2 * a[k] - 5 * q + 4 * c[k] - d[k] + t * (3 * (q - c[k]) + d[k] - a[k]))),
  ) as Point;
}

// Cache radial light profiles once, then blend stars additively. No per-frame
// gradients, external textures or GPU-specific APIs are required.
function light(rgb: string, halo: boolean) {
  const tile = document.createElement('canvas');
  const side = halo ? 128 : 32;
  tile.width = tile.height = side;
  const c = tile.getContext('2d')!;
  const r = side * 0.5;
  const g = c.createRadialGradient(r, r, 0, r, r, r);
  const stops = halo
    ? [
        [0, 1],
        [0.046, 1],
        [0.078, 0.89],
        [0.108, 0.46],
        [0.16, 0.215],
        [0.27, 0.129],
        [0.48, 0.047],
        [0.72, 0.013],
        [1, 0],
      ]
    : [
        [0, 1],
        [0.28, 1],
        [0.48, 0.76],
        [0.68, 0.22],
        [1, 0],
      ];
  for (const [where, opacity] of stops) g.addColorStop(where, 'rgba(' + rgb + ',' + opacity + ')');
  c.fillStyle = g;
  c.fillRect(0, 0, side, side);
  return tile;
}
const hues = [
  '236,247,255',
  '244,242,255',
  '133,212,255',
  '108,177,255',
  '255,156,96',
  '255,206,161',
  '168,242,255',
];
// Use one texture for the entire field, including star halos.
const atlas = document.createElement('canvas');
atlas.width = hues.length * 128;
atlas.height = 160;
const lights = atlas.getContext('2d')!;
hues.forEach((color, i) => {
  lights.drawImage(light(color, true), i * 128, 0);
  lights.drawImage(light(color, false), i * 128, 128);
});
// The galactic center brightens only as the displaced stars converge.
const fog = document.createElement('canvas');
fog.width = fog.height = 256;
const brush = fog.getContext('2d')!;
const bloom = brush.createRadialGradient(128, 128, 0, 128, 128, 128);
for (const [r, opacity] of [
  [0, 1],
  [0.14, 0.94],
  [0.22, 0.73],
  [0.35, 0.39],
  [0.5, 0.17],
  [0.74, 0.045],
  [1, 0],
]) {
  bloom.addColorStop(r, 'rgba(227,239,255,' + opacity + ')');
}
brush.fillStyle = bloom;
brush.fillRect(0, 0, 256, 256);

function createStars(count: number) {
  let seed = 124873;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const normal = () => sqrt(-2 * Math.log(rnd())) * cos(TAU * rnd());
  return Array.from({ length: count }, (_, i) => {
    const k = rnd(),
      core = k > 0.944,
      background = k < 0.205;
    const arm = k < 0.52 ? outer : k < 0.792 ? inner : curl;
    const u = rnd() ** 1.28;
    const p = curve(arm, u);
    if (p[1] < -0.84) p[0] += 0.38 * (p[1] + 0.84) ** 2;
    const width = (0.007 + 0.023 * Math.pow(rnd(), 3) + 0.011 * (1 - u)) * (rnd() < 0.08 ? 3.6 : 1);
    const x = background ? rnd() : core ? normal() * 0.049 : p[0] + width * normal();
    const y = background ? rnd() : core ? normal() * 0.049 : p[1] + width * normal();
    const z = background ? rnd() - 0.5 : core ? normal() * 0.056 : p[2] + normal() * 0.043;
    const picker = rnd();
    const color = core
      ? i % 2
      : picker < 0.43
        ? i % 2
        : picker < 0.705
          ? 2 + (i % 2)
          : picker < 0.91
            ? 4 + (i % 2)
            : 6;
    const bright = rnd();
    const major = background ? bright > 0.983 : core ? bright > 0.991 : bright > 0.926;
    const size = background
      ? 0.34 + 0.54 * rnd() + (major ? 1.6 : 0)
      : major
        ? 1.8 + 3.32 * rnd() ** 2
        : 0.48 + 1.3 * rnd() ** 2;
    const phi = TAU * rnd();
    return {
      background,
      core,
      x,
      y,
      z,
      phase: phi,
      rate: 0.43 + rnd() * 0.94,
      tx: 128 * color,
      ty: major ? 0 : 128,
      tile: major ? 128 : 32,
      opacity: background
        ? major
          ? 0.86
          : 0.16 + 0.55 * rnd()
        : major
          ? 0.89 + rnd() * 0.11
          : 0.44 + rnd() * 0.56,
      diameter: size * (major ? 25 : 3.65),
      sx: cos(phi) * (0.4 + 1.75 * rnd()),
      sy: sin(phi) * (0.4 + 1.75 * rnd()),
      launch: 0.78 + rnd() * 0.63,
      ox: 0,
      oy: 0,
      vx: 0,
      vy: 0,
    };
  });
}
type PointerSample = { x: number; y: number; at: number };

export function createGalaxy(canvas: HTMLCanvasElement, hero: HTMLElement) {
  const ctx = canvas.getContext('2d', { alpha: true })!;
  const hit = hero.querySelector<HTMLButtonElement>('.orbit')!;
  const name = hero.querySelector('h1')!;
  const stars = createStars(4750);
  let width = 0,
    height = 0,
    cx = 0,
    cy = 0,
    scale = 0,
    pixel = 1,
    count = 0;
  let time = 0,
    intro = 1,
    paused = false;
  let yaw = 0,
    pitch = 0,
    targetYaw = 0,
    targetPitch = 0,
    driftX = 0,
    driftY = 0,
    aimX = 0,
    aimY = 0;
  let previous: PointerSample | undefined;
  let down: PointerSample | undefined;
  let distance = 0,
    startYaw = 0,
    startPitch = 0;
  let sweep: { from: PointerSample; to: PointerSample; speed: number } | undefined;
  let heat = 0;
  function resize() {
    width = hero.clientWidth;
    height = hero.clientHeight;
    const narrow = width <= 760;
    const dpr = min(devicePixelRatio || 1, 2, sqrt(2450000 / (width * height)));
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'lighter';
    cx = width * 0.5;
    const rect = hero.getBoundingClientRect();
    const title = name.getBoundingClientRect();
    const available = narrow
      ? title.top - rect.top
      : hero.querySelector('.intro')!.getBoundingClientRect().top - rect.top;
    cy = narrow ? available * 0.555 : title.top - rect.top + title.height * 0.5;
    scale = min((available - cy) * 0.9, width * (narrow ? 0.435 : 0.202));
    pixel = clamp((scale / 277) ** 0.74, 0.54, 1.17);
    count = Math.round(clamp(scale * 12 + 1090, 2380, stars.length));
  }
  function sample(e: PointerEvent) {
    const box = hero.getBoundingClientRect();
    return { x: e.clientX - box.left, y: e.clientY - box.top, at: e.timeStamp };
  }
  function scatter(amount: number) {
    for (let i = 0; i < count; i++) {
      const p = stars[i],
        gain = amount * scale * (p.background ? 0.35 : 1);
      p.vx += p.sx * gain;
      p.vy += p.sy * gain;
    }
  }
  function reset() {
    intro = 0;
    heat = 0;
    time = 0;
    yaw = pitch = targetYaw = targetPitch = 0;
    previous = sweep = down = undefined;
    aimX = aimY = driftX = driftY = 0;
    for (const particle of stars) particle.ox = particle.oy = particle.vx = particle.vy = 0;
  }
  hit.addEventListener('pointerdown', (e) => {
    if (paused || !e.isPrimary || e.button !== 0) return;
    previous = down = sample(e);
    distance = 0;
    startYaw = targetYaw;
    startPitch = targetPitch;
    hit.setPointerCapture(e.pointerId);
  });
  hero.addEventListener(
    'pointermove',
    (e) => {
      if (paused || !e.isPrimary) return;
      const to = sample(e);
      const from = previous && (down || to.at - previous.at < 450) ? previous : to;
      const dx = to.x - from.x,
        dy = to.y - from.y,
        len = Math.hypot(dx, dy);
      aimX = (to.x / width - 0.5) * 2;
      aimY = (to.y / height - 0.5) * 2;
      if (down) {
        const travelX = to.x - down.x,
          travelY = to.y - down.y;
        distance = max(distance, Math.hypot(travelX, travelY));
        targetYaw = clamp(startYaw + (travelX * 2.7) / scale, -Math.PI, Math.PI);
        targetPitch = clamp(startPitch + (travelY * 2.35) / scale, -1.42, 1.42);
      }
      const speed = clamp(len / clamp(to.at - from.at, 6, 48), 0, 2.6);
      if (len > 0) {
        sweep = { from: sweep?.from ?? from, to, speed: max(speed, sweep?.speed ?? 0) };
        heat = min(1, heat + (len / scale) * 0.27);
      }
      previous = to;
    },
    { passive: true },
  );
  function endDrag() {
    down = undefined;
    previous = undefined;
  }
  hit.addEventListener('lostpointercapture', endDrag);
  hero.addEventListener('pointerleave', () => {
    aimX = aimY = 0;
    previous = undefined;
  });
  hit.onclick = (e) => {
    if (!paused && (e.detail === 0 || distance < 6)) {
      scatter(8.8);
      heat = 1;
    }
  };
  hit.onkeydown = (e) => {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key) || paused) return;
    e.preventDefault();
    targetYaw += e.key === 'ArrowLeft' ? -0.65 : e.key === 'ArrowRight' ? 0.65 : 0;
    targetPitch += e.key === 'ArrowUp' ? -0.5 : e.key === 'ArrowDown' ? 0.5 : 0;
  };
  function draw(dt: number) {
    time += dt;
    intro = min(1, intro + dt / 1.75);
    heat *= exp(-3.3 * dt);
    if (!down) {
      targetYaw *= exp(-2.3 * dt);
      targetPitch *= exp(-2.3 * dt);
    }
    const ease = 1 - exp(-dt * 9);
    yaw += (targetYaw - yaw) * ease;
    pitch += (targetPitch - pitch) * ease;
    driftX += (aimX - driftX) * ease;
    driftY += (aimY - driftY) * ease;
    const ry = yaw + driftX * 0.19 + sin(time * 0.35) * 0.059;
    const rx = pitch + driftY * 0.15 + sin(time * 0.41) * 0.042;
    const turn = sin(time * 0.33) * 0.043;
    const ax = cos(rx),
      bx = sin(rx),
      ay = cos(ry),
      by = sin(ry),
      az = cos(turn),
      bz = sin(turn);
    const focusX = cx + driftX * scale * 0.035,
      focusY = cy + driftY * scale * 0.025;
    const radius = clamp(0.62 * scale, 82, 210);
    const lineX = sweep ? sweep.to.x - sweep.from.x : 0,
      lineY = sweep ? sweep.to.y - sweep.from.y : 0;
    const lineSq = max(0.001, lineX * lineX + lineY * lineY);
    const friction = 4.85,
      freq = 2.7,
      spring = friction * friction + freq * freq;
    const loss = exp(-dt * friction),
      cs = cos(freq * dt),
      sn = sin(freq * dt) / freq;
    ctx.clearRect(0, 0, width, height);
    let density = 0;
    for (let i = 0; i < count; i++) {
      const p = stars[i];
      const wave = sin(time * p.rate + p.phase);
      let x: number,
        y: number,
        depth = 1;
      if (p.background) {
        x = p.x * width + driftX * p.z * 36 + wave * 1.4;
        y = p.y * height + driftY * p.z * 32 + cos(p.phase + time * 0.21) * 2.2;
      } else {
        const px = p.x + 0.008 * wave,
          py = p.y + cos(time * p.rate + p.phase) * 0.008;
        const xx = px * ay + p.z * by,
          zz = p.z * ay - px * by;
        const yy = py * ax - zz * bx;
        depth = 1 / (1 - (zz * ax + py * bx) * 0.125);
        x = focusX + scale * (xx * az - yy * bz) * depth;
        y = focusY + scale * (yy * az + xx * bz) * depth;
      }
      // Apply impulses along the whole cursor segment, even on fast sweeps.
      if (sweep) {
        const relX = x + p.ox - sweep.from.x,
          relY = y + p.oy - sweep.from.y;
        const f = clamp((relX * lineX + relY * lineY) / lineSq, 0, 1);
        const a = relX - f * lineX,
          b = relY - f * lineY,
          d2 = a * a + b * b;
        if (d2 < radius * radius) {
          const d = sqrt(d2) + 0.6;
          const strength =
            max(0, 1 - d / radius) ** 1.14 *
            (2.5 + 3.8 * sweep.speed) *
            scale *
            (p.background ? 0.24 : 1);
          p.vx += strength * (a / d + 0.67 * p.sx) + lineX * 1.26;
          p.vy += strength * (b / d + 0.67 * p.sy) + lineY * 1.26;
        }
      }
      // Closed-form underdamped spring remains stable at low frame rates.
      const ox = p.ox,
        oy = p.oy;
      p.ox = loss * (ox * cs + (p.vx + friction * ox) * sn);
      p.oy = loss * (oy * cs + (p.vy + friction * oy) * sn);
      p.vx = loss * (p.vx * cs - (friction * p.vx + spring * ox) * sn);
      p.vy = loss * (p.vy * cs - (friction * p.vy + spring * oy) * sn);
      const launch = intro < 1 ? min(1, (1 - intro) * p.launch) ** 3 : 0;
      const spread = (launch * 1.42 + heat * (p.background ? 0.015 : 0.074)) * scale;
      x += p.ox + p.sx * spread;
      y += p.oy + p.sy * spread;
      if (p.core && Math.abs(x - focusX) < 0.12 * scale && Math.abs(y - focusY) < 0.12 * scale)
        density++;
      const diameter = p.diameter * pixel * depth * (1 + wave * 0.1);
      if (x < -diameter || x > width + diameter || y < -diameter || y > height + diameter) continue;
      ctx.globalAlpha = min(1, p.opacity * (0.91 + 0.21 * wave)) * (p.core ? 0.36 : 1);
      ctx.drawImage(
        atlas,
        p.tx,
        p.ty,
        p.tile,
        p.tile,
        x - diameter / 2,
        y - diameter / 2,
        diameter,
        diameter,
      );
    }
    sweep = undefined;
    const size = scale * 0.83;
    ctx.globalAlpha = min(1, ((density / count) * 20) ** 2);
    ctx.drawImage(fog, focusX - size / 2, focusY - size / 2, size, size);
    ctx.globalAlpha = 1;
  }
  return {
    resize,
    draw,
    reset,
    setPaused(value: boolean) {
      paused = value;
      hit.setAttribute('aria-disabled', String(value));
      if (value) {
        endDrag();
        sweep = undefined;
      }
    },
  };
}
