/**
 * Custom cursor: sharp violet dot (exact pointer) + soft ring (eased) + a restrained sparkle trail.
 * Only runs on fine pointers (mouse / trackpad). Sparkles are skipped for prefers-reduced-motion.
 */
const COLORS = ['#c95c86', '#eab4c7', '#5a2a9c', '#b9a0e6', '#f3c9d9'];
const MAX_PARTICLES = 40;

type P = { x: number; y: number; vx: number; vy: number; life: number; age: number; size: number; rot: number; vr: number; color: string };

export function initCursor(reduced: boolean) {
  const root = document.documentElement;
  const ring = document.querySelector<HTMLElement>('.cursor-ring');
  const dot = document.querySelector<HTMLElement>('.cursor-dot');
  const canvas = document.querySelector<HTMLCanvasElement>('.spark-canvas');
  if (!ring || !dot || !canvas) return null;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  root.classList.add('has-cursor');
  const label = ring.querySelector('span');

  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  let tx = -100, ty = -100, rx = -100, ry = -100, lastSx = -100, lastSy = -100, lastSpawn = 0;
  let running = false;
  const particles: P[] = [];

  const spawn = (x: number, y: number, n = 1, spread = 0.6, speed = 0.35) => {
    if (reduced) return;
    for (let i = 0; i < n && particles.length < MAX_PARTICLES; i++) {
      const a = Math.random() * Math.PI * 2;
      particles.push({
        x: x + (Math.random() - 0.5) * 10, y: y + (Math.random() - 0.5) * 10,
        vx: Math.cos(a) * speed * spread * (0.4 + Math.random()), vy: Math.sin(a) * speed * spread * (0.4 + Math.random()) + 0.12,
        life: 650 + Math.random() * 450, age: 0, size: 5 + Math.random() * 7, rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.004,
        color: COLORS[(Math.random() * COLORS.length) | 0],
      });
    }
    start();
  };

  const star = (c: CanvasRenderingContext2D, s: number) => {
    c.beginPath();
    c.moveTo(0, -s);
    c.quadraticCurveTo(s * 0.12, -s * 0.12, s, 0);
    c.quadraticCurveTo(s * 0.12, s * 0.12, 0, s);
    c.quadraticCurveTo(-s * 0.12, s * 0.12, -s, 0);
    c.quadraticCurveTo(-s * 0.12, -s * 0.12, 0, -s);
    c.closePath();
    c.fill();
  };

  let prev = performance.now();
  const frame = (now: number) => {
    const dt = Math.min(now - prev, 48);
    prev = now;
    // ring follows with easing (instant under reduced motion)
    const k = reduced ? 1 : 1 - Math.pow(0.0009, dt / 1000);
    rx += (tx - rx) * k; ry += (ty - ry) * k;
    ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.scale(dpr, dpr);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.age += dt;
      if (p.age >= p.life) { particles.splice(i, 1); continue; }
      const t = p.age / p.life;
      p.x += p.vx * dt * 0.06; p.y += p.vy * dt * 0.06; p.rot += p.vr * dt;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = (1 - t) * (t < 0.12 ? t / 0.12 : 1) * 0.9;
      ctx.fillStyle = p.color;
      star(ctx, p.size * (1 - t * 0.55));
      ctx.restore();
    }
    const settled = Math.abs(tx - rx) < 0.1 && Math.abs(ty - ry) < 0.1;
    if (particles.length || !settled) requestAnimationFrame(frame);
    else running = false;
  };
  function start() { if (!running) { running = true; prev = performance.now(); requestAnimationFrame(frame); } }

  const show = () => { ring.classList.add('on'); dot.classList.add('on'); };
  const hide = () => { ring.classList.remove('on'); dot.classList.remove('on'); };

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
    tx = e.clientX; ty = e.clientY;
    dot.style.transform = `translate3d(${tx}px, ${ty}px, 0)`; // exact, no lag
    show();
    const now = performance.now();
    if (Math.hypot(tx - lastSx, ty - lastSy) > 26 && now - lastSpawn > 40) {
      spawn(tx, ty, 1, 0.5);
      lastSx = tx; lastSy = ty; lastSpawn = now;
    }
    start();
  }, { passive: true });

  document.addEventListener('mouseleave', hide);
  document.addEventListener('mouseenter', show);
  window.addEventListener('pointerdown', () => { root.classList.add('cursor-down'); spawn(tx, ty, 6, 1.4, 0.5); });
  window.addEventListener('pointerup', () => root.classList.remove('cursor-down'));

  // Hover states
  const states = ['cursor-link', 'cursor-view', 'cursor-avatar'];
  const setState = (s: string | null) => { states.forEach((c) => root.classList.toggle(c, c === s)); };
  document.addEventListener('pointerover', (e) => {
    const t = e.target as Element | null;
    if (!t || !t.closest) return;
    const custom = t.closest<HTMLElement>('[data-cursor]');
    if (custom) {
      const kind = custom.dataset.cursor;
      if (label && kind === 'view') label.textContent = custom.dataset.cursorLabel || 'View';
      setState(kind === 'view' ? 'cursor-view' : kind === 'avatar' ? 'cursor-avatar' : 'cursor-link');
    } else if (t.closest('a, button, summary')) setState('cursor-link');
    else setState(null);
  });

  return { burst: (x: number, y: number, n = 10) => spawn(x, y, n, 1.6, 0.6) };
}
