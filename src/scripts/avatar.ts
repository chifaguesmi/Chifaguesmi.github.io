/**
 * Interactive avatar.
 * The cut-out illustration is drawn on a WebGL canvas through a small "2.5D" shader:
 * every pixel is displaced by how close to the viewer it is (head > shoulders > laptop > cup),
 * the head also rolls around the neck, and the irises slide toward the pointer.
 * Result: the head follows the cursor left / right / up / down with no ghosting.
 * Without WebGL, or with prefers-reduced-motion, the plain <img> is shown instead.
 */
const VERT = `attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}`;
const FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 v;
uniform sampler2D t;
uniform vec2 look;
void main(){
  vec2 P = v * 1000.;
  float head  = smoothstep(1.35, .55, length((P - vec2(480., 300.)) / vec2(255., 300.)));
  float torso = smoothstep(420., 620., P.y) * .30;
  float lap   = smoothstep(330., 430., P.x) * smoothstep(640., 720., P.y);
  float cup   = (1. - smoothstep(150., 230., P.x)) * smoothstep(540., 620., P.y);
  torso *= (1. - .65 * lap) * (1. - .7 * cup);
  float z = max(head, torso);
  // head rolls around the neck
  vec2 piv = vec2(490., 560.);
  float ang = -look.x * .06 * head + look.y * .012 * head;
  float c = cos(ang), s = sin(ang);
  vec2 r = P - piv;
  vec2 Q = piv + vec2(c * r.x - s * r.y, s * r.x + c * r.y);
  // depth parallax (px in a 1000px frame)
  Q -= vec2(look.x * 30., look.y * 20.) * z;
  // irises glide toward the cursor
  vec2 g = vec2(look.x * 4.2, look.y * 3.0);
  Q -= g * smoothstep(21., 7., length(Q - vec2(472., 265.)));
  Q -= g * smoothstep(21., 7., length(Q - vec2(583., 289.)));
  vec4 col = texture2D(t, Q / 1000.);
  gl_FragColor = vec4(col.rgb * col.a, col.a);
}`;

export function initAvatar({ reduced, burst }: { reduced: boolean; burst?: (x: number, y: number, n?: number) => void }) {
  const stage = document.querySelector<HTMLElement>('.avatar');
  if (!stage) return;
  const img = stage.querySelector<HTMLImageElement>('.avatar-fallback');
  const canvas = stage.querySelector<HTMLCanvasElement>('.avatar-gl');
  const hit = stage.querySelector<HTMLElement>('.avatar-hit');

  if (hit) {
    let last = 0;
    hit.addEventListener('pointerenter', (e) => {
      const now = performance.now();
      if (now - last < 700) return;
      last = now;
      burst?.(e.clientX, e.clientY, 9);
    });
    hit.addEventListener('click', (e) => burst?.(e.clientX, e.clientY, 14));
  }
  if (!img || !canvas || reduced) return;

  const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false }) as WebGLRenderingContext | null;
  if (!gl) return;

  const compile = (type: number, src: string) => {
    const sh = gl.createShader(type)!;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
  };
  const vs = compile(gl.VERTEX_SHADER, VERT);
  const fs = compile(gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) return;
  const prog = gl.createProgram()!;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'a');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const uLook = gl.getUniformLocation(prog, 'look');
  gl.clearColor(0, 0, 0, 0);

  let nx = 0, ny = 0, cx = 0, cy = 0;
  let lastMove = 0, visible = true, raf = 0, ready = false;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    const w = Math.max(2, Math.round(stage.clientWidth * dpr));
    if (canvas.width !== w) { canvas.width = w; canvas.height = w; }
    gl.viewport(0, 0, canvas.width, canvas.height);
  };

  const draw = () => {
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(uLook, cx, cy);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    // whole figure leans toward the pointer a little, on top of the shader warp
    stage.style.setProperty('--lx', cx.toFixed(3));
    stage.style.setProperty('--ly', cy.toFixed(3));
  };

  const render = (t: number) => {
    raf = 0;
    if (!visible || !ready) return;
    const idle = performance.now() - lastMove > 2800;
    if (idle) { nx = Math.sin(t / 2200) * 0.42; ny = Math.sin(t / 3000 + 1) * 0.2; }
    cx += (nx - cx) * 0.11;
    cy += (ny - cy) * 0.11;
    draw();
    if (idle || Math.abs(nx - cx) > 0.002 || Math.abs(ny - cy) > 0.002) raf = requestAnimationFrame(render);
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(render); };

  const clamp = (n: number) => Math.max(-1, Math.min(1, n));
  window.addEventListener('pointermove', (e) => {
    const r = stage.getBoundingClientRect();
    const fx = r.left + r.width * 0.5, fy = r.top + r.height * 0.3;
    nx = clamp(((e.clientX - fx) / (window.innerWidth * 0.5)) * 1.35);
    ny = clamp(((e.clientY - fy) / (window.innerHeight * 0.5)) * 1.35);
    lastMove = performance.now();
    kick();
  }, { passive: true });
  document.addEventListener('pointerleave', () => { nx = 0; ny = 0; kick(); });
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) kick(); }, { threshold: 0.05 }).observe(stage);
  new ResizeObserver(() => { resize(); if (ready) draw(); }).observe(stage);
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); stage.classList.remove('is-gl'); ready = false; });

  const start = () => {
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    resize();
    ready = true;
    draw();
    stage.classList.add('is-gl');
    kick();
  };
  if (img.complete && img.naturalWidth) start();
  else img.addEventListener('load', start, { once: true });
}
