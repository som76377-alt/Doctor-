const canvas = document.getElementById('sky');
const ctx = canvas.getContext('2d', { alpha: false });

let W, H, DPR;
function resize() {
  DPR = Math.min(window.devicePixelRatio || 1, 1.25);
  W = window.innerWidth;
  H = window.innerHeight;
  canvas.width = W * DPR;
  canvas.height = H * DPR;
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
}
window.addEventListener('resize', resize);
resize();

function makeGlow(core, mid, size) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  const h = size / 2;
  const grad = g.createRadialGradient(h, h, 0, h, h, h);
  grad.addColorStop(0, core);
  grad.addColorStop(0.28, mid);
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return c;
}

const tips = [
  makeGlow('#ffffff', 'rgba(255, 210, 110, 0.9)', 20),
  makeGlow('#ffffff', 'rgba(200, 230, 255, 0.9)', 20),
  makeGlow('#ffffff', 'rgba(255, 130, 180, 0.9)', 20),
  makeGlow('#fff8e7', 'rgba(255, 165, 50, 0.95)', 20)
];
const skyFlash = makeGlow('rgba(255, 215, 140, 0.2)', 'rgba(255, 145, 45, 0.05)', 192);

const strokeColors = [
  'rgba(255, 215, 125, 0.48)',
  'rgba(210, 232, 255, 0.48)',
  'rgba(255, 135, 185, 0.48)',
  'rgba(255, 185, 95, 0.52)'
];

const MAX = 1600;
let activeCount = 0;
let cursor = 0;

const pool = Array.from({ length: MAX }, () => ({
  active: false, x: 0, y: 0, hx1: 0, hy1: 0, hx2: 0, hy2: 0,
  vx: 0, vy: 0, alpha: 1, decay: 0.01, drag: 0.95, gravity: 0.04,
  colorIdx: 0, tipSize: 5, crackleAt: 0, strobe: false
}));

const flashes = [];

function spawn(opts) {
  const p = pool[cursor];
  cursor = (cursor + 1) % MAX;
  if (!p.active) activeCount++;
  p.active = true;
  p.x = p.hx1 = p.hx2 = opts.x;
  p.y = p.hy1 = p.hy2 = opts.y;
  p.vx = opts.vx; p.vy = opts.vy;
  p.alpha = 1; p.decay = opts.decay;
  p.drag = opts.drag; p.gravity = opts.gravity;
  p.colorIdx = opts.colorIdx; p.tipSize = opts.tipSize;
  p.crackleAt = opts.crackleAt || 0; p.strobe = opts.strobe || false;
}

function detonateShell(x, y, style) {
  if (flashes.length < 5) {
    flashes.push({ x, y, alpha: 1, size: Math.min(W, H) * 0.8 });
  }
  const squashX = 0.82 + Math.random() * 0.36;
  const squashY = 0.82 + Math.random() * 0.36;
  const drift = (Math.random() - 0.5) * 0.55;
  const densityScale = activeCount > 1000 ? 0.65 : 1.0;

  if (style === 'kamuro') {
    const count = Math.floor(230 * densityScale);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const radial = 0.35 + 0.65 * Math.pow(Math.random(), 0.45);
      const speed = radial * 7.0;
      spawn({
        x, y,
        vx: Math.sin(phi) * Math.cos(theta) * speed * squashX + drift,
        vy: Math.sin(phi) * Math.sin(theta) * speed * squashY,
        decay: 0.007 + Math.random() * 0.004, drag: 0.948, gravity: 0.052,
        colorIdx: 3, tipSize: 5.5
      });
    }
  } else if (style === 'chrysanthemum') {
    const count = Math.floor(190 * densityScale);
    const coreLimit = Math.floor(50 * densityScale);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const isCore = i < coreLimit;
      const speed = isCore ? (1.5 + Math.random() * 2.2) : (4.8 + Math.random() * 2.7);
      spawn({
        x, y,
        vx: Math.sin(phi) * Math.cos(theta) * speed * squashX + drift,
        vy: Math.sin(phi) * Math.sin(theta) * speed * squashY,
        decay: isCore ? 0.015 : (0.009 + Math.random() * 0.005),
        drag: 0.955, gravity: 0.038,
        colorIdx: isCore ? 2 : 1, tipSize: isCore ? 6 : 5
      });
    }
  } else {
    const count = Math.floor(85 * densityScale);
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.8 + Math.random() * 6.0;
      spawn({
        x, y,
        vx: Math.cos(angle) * speed * squashX + drift,
        vy: Math.sin(angle) * speed * squashY,
        decay: 0.013 + Math.random() * 0.006, drag: 0.952, gravity: 0.042,
        colorIdx: 0, tipSize: 6.2,
        crackleAt: 18 + Math.floor(Math.random() * 34)
      });
    }
  }
}

const rockets = [];
window.launchFirework = function(tx, ty, style = 'kamuro') {
  if (rockets.length > 8) return;
  const sx = W * (0.25 + Math.random() * 0.5);
  const sy = H;
  const frames = 36 + Math.floor(Math.random() * 10);
  const g = 0.068;
  rockets.push({
    x: sx, y: sy,
    vx: (tx - sx) / frames,
    vy: (ty - sy - 0.5 * g * frames * frames) / frames,
    g, frames, style, phase: Math.random() * 6
  });
};

setTimeout(() => {
  window.launchFirework(W * 0.32, H * 0.28, 'chrysanthemum');
  setTimeout(() => window.launchFirework(W * 0.68, H * 0.25, 'crackle'), 220);
  setTimeout(() => window.launchFirework(W * 0.50, H * 0.22, 'kamuro'), 460);
}, 120);

let timer = 0;
const styles = ['kamuro', 'chrysanthemum', 'crackle'];
const buckets = [[], [], [], []];

function render() {
  requestAnimationFrame(render);
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = 'rgba(2, 3, 7, 0.28)';
  ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'lighter';

  for (let i = flashes.length - 1; i >= 0; i--) {
    const f = flashes[i];
    ctx.globalAlpha = f.alpha;
    ctx.drawImage(skyFlash, f.x - f.size * 0.5, f.y - f.size * 0.5, f.size, f.size);
    f.alpha -= 0.05;
    if (f.alpha <= 0) flashes.splice(i, 1);
  }

  for (let i = rockets.length - 1; i >= 0; i--) {
    const r = rockets[i];
    r.phase += 0.25;
    r.x += r.vx + Math.sin(r.phase) * 0.3;
    r.y += r.vy;
    r.vy += r.g;
    r.frames--;
    ctx.globalAlpha = 0.95;
    ctx.drawImage(tips[3], r.x - 5, r.y - 5, 10, 10);
    if (Math.random() < 0.6) {
      spawn({
        x: r.x, y: r.y,
        vx: (Math.random() - 0.5) * 0.6, vy: 0.5 + Math.random() * 1.1,
        decay: 0.055, drag: 0.92, gravity: 0.02, colorIdx: 0, tipSize: 3
      });
    }
    if (r.frames <= 0) {
      detonateShell(r.x, r.y, r.style);
      rockets.splice(i, 1);
    }
  }

  buckets[0].length = buckets[1].length = buckets[2].length = buckets[3].length = 0;

  for (let i = 0; i < MAX; i++) {
    const p = pool[i];
    if (!p.active) continue;
    p.hx2 = p.hx1; p.hy2 = p.hy1;
    p.hx1 = p.x; p.hy1 = p.y;
    p.vx *= p.drag; p.vy *= p.drag; p.vy += p.gravity;
    p.x += p.vx; p.y += p.vy; p.alpha -= p.decay;

    if (p.crackleAt > 0) {
      p.crackleAt--;
      if (p.crackleAt === 0) {
        const subCount = activeCount > 1100 ? 4 : 6;
        for (let c = 0; c < subCount; c++) {
          const a = Math.random() * Math.PI * 2;
          const s = 0.9 + Math.random() * 2.5;
          spawn({
            x: p.x, y: p.y,
            vx: p.vx * 0.25 + Math.cos(a) * s, vy: p.vy * 0.25 + Math.sin(a) * s,
            decay: 0.036 + Math.random() * 0.02, drag: 0.9, gravity: 0.03,
            colorIdx: 1, tipSize: 4.5, strobe: true
          });
        }
        p.active = false; activeCount--; continue;
      }
    }
    if (p.alpha <= 0.03) { p.active = false; activeCount--; continue; }
    buckets[p.colorIdx].push(p);
  }

  ctx.lineWidth = 1.05;
  ctx.globalAlpha = 1;
  for (let c = 0; c < 4; c++) {
    const list = buckets[c];
    if (list.length === 0) continue;
    ctx.strokeStyle = strokeColors[c];
    ctx.beginPath();
    for (let j = 0; j < list.length; j++) {
      const p = list[j];
      if (p.strobe && Math.random() < 0.4) continue;
      ctx.moveTo(p.hx2, p.hy2);
      ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();
  }

  for (let c = 0; c < 4; c++) {
    const list = buckets[c];
    const sprite = tips[c];
    for (let j = 0; j < list.length; j++) {
      const p = list[j];
      const visAlpha = (p.strobe && Math.random() < 0.4) ? p.alpha * 0.15 : p.alpha;
      ctx.globalAlpha = visAlpha;
      const half = p.tipSize * 0.5;
      ctx.drawImage(sprite, p.x - half, p.y - half, p.tipSize, p.tipSize);
    }
  }

  ctx.globalAlpha = 1;
  timer++;
if (timer > 95) {
timer = 0;
const pick = styles[Math.floor(Math.random() * styles.length)];
window.launchFirework(W * (0.2 + Math.random() * 0.6), H * (0.18 + Math.random() * 0.3), pick);
}
}
let lastTap = 0;
canvas.addEventListener('pointerdown', (e) => {
const now = performance.now();
if (now - lastTap < 110) return;
lastTap = now;
const pick = styles[Math.floor(Math.random() * styles.length)];
window.launchFirework(e.clientX, e.clientY, pick);
});
render();
