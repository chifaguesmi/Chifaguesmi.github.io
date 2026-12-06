/**
 * Layered, pointer-responsive avatar.
 * The same illustration is stacked three times: body (static, tiny counter-shift),
 * head (feathered mask, turns + tilts around the neck) and face (feathered mask on the
 * eyes/nose/mouth, drifts a little further). At rest the layers coincide, so the portrait is seamless.
 */
export function initAvatar({ reduced, burst }: { reduced: boolean; burst?: (x: number, y: number, n?: number) => void }) {
  const stage = document.querySelector<HTMLElement>('.avatar');
  if (!stage) return;
  const body = stage.querySelector<HTMLElement>('.avatar-body');
  const head = stage.querySelector<HTMLElement>('.avatar-head');
  const face = stage.querySelector<HTMLElement>('.avatar-face');
  const hit = stage.querySelector<HTMLElement>('.avatar-hit');
  if (!body || !head || !face) return;

  let nx = 0, ny = 0, cx = 0, cy = 0; // target / current, each in [-1, 1]
  let lastMove = 0;
  let visible = true;
  let raf = 0;

  const clamp = (v: number) => Math.max(-1, Math.min(1, v));
  const onMove = (x: number, y: number) => {
    const r = stage.getBoundingClientRect();
    const px = r.left + r.width / 2, py = r.top + r.height * 0.3;
    // Normalise by a generous radius so far-away cursors still read as a direction
    nx = clamp((x - px) / (window.innerWidth * 0.45));
    ny = clamp((y - py) / (window.innerHeight * 0.45));
    lastMove = performance.now();
    kick();
  };

  if (!reduced) {
    window.addEventListener('pointermove', (e) => onMove(e.clientX, e.clientY), { passive: true });
    window.addEventListener('pointerleave', () => { nx = 0; ny = 0; kick(); });
  }

  const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) kick(); }, { threshold: 0.05 });
  io.observe(stage);

  const w = () => stage.getBoundingClientRect().width;
  const render = (t: number) => {
    raf = 0;
    if (!visible) return;
    // idle sway when nobody is moving a pointer (and always on touch devices)
    const idle = performance.now() - lastMove > 2600;
    if (idle && !reduced) {
      nx = Math.sin(t / 2300) * 0.38;
      ny = Math.sin(t / 3100 + 1) * 0.16;
    }
    cx += (nx - cx) * 0.085;
    cy += (ny - cy) * 0.085;
    const u = w() / 560; // scale movement with rendered size
    // Head: rotate around the neck + small shift. Limited to subtle angles.
    head.style.transform = `translate3d(${cx * 4 * u}px, ${cy * 3 * u}px, 0) rotate(${cx * 2.2 + cy * -0.5}deg) scale(${1 + Math.abs(cy) * 0.006})`;
    // Face features drift a bit further than the head, which reads as the gaze turning
    face.style.transform = `translate3d(${cx * 5 * u}px, ${cy * 3.5 * u}px, 0)`;
    body.style.transform = `translate3d(${cx * -1 * u}px, 0, 0)`;
    if (idle && !reduced) raf = requestAnimationFrame(render);
    else if (Math.abs(nx - cx) > 0.002 || Math.abs(ny - cy) > 0.002) raf = requestAnimationFrame(render);
  };
  function kick() { if (!raf) raf = requestAnimationFrame(render); }
  kick();

  if (hit) {
    let last = 0;
    const pop = (e: PointerEvent) => {
      const now = performance.now();
      if (now - last < 700) return;
      last = now;
      burst?.(e.clientX, e.clientY, 9);
    };
    hit.addEventListener('pointerenter', pop);
    hit.addEventListener('click', (e) => burst?.(e.clientX, e.clientY, 14));
  }
}
