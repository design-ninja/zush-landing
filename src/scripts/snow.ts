// White snow falling over the page: it shows on pictures, buttons and dark areas
// and melts into white ones on purpose. The motion, shaders and camera come from
// Christmas Snow 3D (MIT, /licenses/christmas-snow-3d.txt), drawn with raw WebGL
// so the GPU moves the flakes. It is decoration only:
//  - starts when the browser is idle and never for prefers-reduced-motion;
//  - stays off when WebGL is missing or runs in software, where every frame
//    would block the main thread;
//  - pauses in hidden tabs and goes away when frames come in under ~24 fps.

import { compile, isSoftwareRenderer, lookAt, perspective } from '@/utils/webgl';

// Positions live in a cube of side 2, scaled by the camera distance, so a resize
// stretches the same snowfall instead of dealing a new one.
const VERT = `
precision highp float;
attribute vec3 aPos;
attribute vec3 aVelocity;
uniform mat4 uProj;
uniform mat4 uView;
uniform vec3 uCamera;
uniform float uDepth;
uniform float uFrames;
uniform float uSize;
varying float vAlpha;
void main() {
  vec3 p = mod(aPos * uDepth + aVelocity * uFrames + uDepth, 2.0 * uDepth) - uDepth;
  vec4 view = uView * vec4(p, 0.9);
  float near = 200.0 / length(view.xyz);
  float fade = max(0.0, 1.0 - distance(uCamera, p) / 1500.0);
  vAlpha = fade * fade;
  gl_PointSize = near * uSize;
  gl_Position = uProj * view;
}`;

const FRAG = `
precision mediump float;
varying float vAlpha;
void main() {
  gl_FragColor = vec4(max(0.0, 1.0 - 2.0 * length(gl_PointCoord - 0.5)) * vAlpha);
}`;

const MAX_FLAKES = 12000;
const MAX_DPR = 1.5;
const FLAKE_SIZE = 32;
const SLOW_FRAME_MS = 42;
// Give up after this much slow time, so a page load or a star flight does not end the snow.
const SLOW_LIMIT_MS = 4000;

function createFlakes() {
  const data = new Float32Array(MAX_FLAKES * 6);
  for (let i = 0; i < data.length; i += 6) {
    const tilt = (Math.random() * 130 - 65) * Math.PI / 180;
    const turn = Math.random() * 1.5 * Math.PI;
    const drift = Math.cos(tilt) * Math.sin(tilt) * Math.sin(turn);
    data.set([
      Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 2 - 1,
      drift, -Math.cos(tilt), -drift * Math.sin(turn),
    ], i);
  }
  return data;
}

function startSnow(canvas: HTMLCanvasElement, motion: MediaQueryList) {
  const gl = canvas.getContext('webgl', {
    antialias: false, depth: false, powerPreference: 'low-power', failIfMajorPerformanceCaveat: true,
  });
  if (!gl || isSoftwareRenderer(gl)) return;
  const program = gl.createProgram()!;
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERT));
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, createFlakes(), gl.STATIC_DRAW);
  ['aPos', 'aVelocity'].forEach((name, i) => {
    const location = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, 3, gl.FLOAT, false, 24, i * 12);
  });
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const u = (name: string) => gl.getUniformLocation(program, name);
  const uProj = u('uProj'), uView = u('uView'), uCamera = u('uCamera'), uDepth = u('uDepth');
  const uFrames = u('uFrames'), uSize = u('uSize');

  let width = 1, height = 1, depth = 1, count = 0, size = 0;
  const pointer = { x: .5, y: .5 };
  const target = { x: 0, y: 0 };
  const camera = { x: 0, y: 0 };
  // The view leans with the pointer and rises with the page scroll.
  const aim = () => {
    target.x = width * (1 - 2 * pointer.x) / 8;
    target.y = height * (pointer.y - 1 + 2 * scrollY / document.documentElement.scrollHeight) / 4;
  };
  const resize = () => {
    width = canvas.clientWidth || 1;
    height = canvas.clientHeight || 1;
    depth = Math.max(width, height) / 1.8;
    count = Math.min(MAX_FLAKES, Math.round(width * height / 200));
    // The original draws the same flake in device pixels on every screen.
    const dpr = Math.min(devicePixelRatio, MAX_DPR);
    size = FLAKE_SIZE * dpr / devicePixelRatio;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniformMatrix4fv(uProj, false, perspective(75 * Math.PI / 180, width / height, 1, 10000));
    gl.uniform1f(uDepth, depth);
    aim();
  };
  let raf = 0, last = 0, time = 0, slowTime = 0, tooSlow = false;
  const tick = (now: number) => {
    const gap = now - last;
    const dt = Math.min(gap / 1000, .05);
    last = now;
    time += dt;
    slowTime = Math.max(0, slowTime + (gap > SLOW_FRAME_MS ? Math.min(gap, 250) : -gap));
    if (slowTime > SLOW_LIMIT_MS) {
      tooSlow = true;
      sync();
      return;
    }
    const follow = 1 - Math.exp(-6 * dt);
    camera.x += (target.x - camera.x) * follow;
    camera.y += (target.y - camera.y) * follow;
    gl.uniform3f(uCamera, camera.x, camera.y, depth);
    gl.uniformMatrix4fv(uView, false, lookAt([camera.x, camera.y, depth], [0, 0, 0]));
    gl.uniform1f(uFrames, time * 60);
    gl.uniform1f(uSize, size * (1 - (1 - Math.min(1, time / 2.7)) ** 5));
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.POINTS, 0, count);
    raf = requestAnimationFrame(tick);
  };
  const sync = () => {
    cancelAnimationFrame(raf);
    const visible = !motion.matches && !tooSlow;
    canvas.toggleAttribute('data-ready', visible);
    if (!visible || document.hidden) return;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  };

  resize();
  Object.assign(camera, target);
  new ResizeObserver(resize).observe(canvas);
  window.addEventListener('scroll', aim, { passive: true });
  window.addEventListener('pointermove', (event) => {
    pointer.x = event.clientX / width;
    pointer.y = event.clientY / height;
    aim();
  }, { passive: true });
  document.addEventListener('visibilitychange', sync);
  motion.addEventListener('change', sync);
  sync();
}

function boot() {
  const canvas = document.querySelector<HTMLCanvasElement>('[data-snow]');
  if (!canvas) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const start = () => {
    try {
      startSnow(canvas, motion);
    } catch {
      // Decoration only: the page stays as it is without WebGL.
    }
  };
  if (motion.matches) motion.addEventListener('change', start, { once: true });
  else start();
}

if ('requestIdleCallback' in window) window.requestIdleCallback(boot, { timeout: 2000 });
else setTimeout(boot, 300);
