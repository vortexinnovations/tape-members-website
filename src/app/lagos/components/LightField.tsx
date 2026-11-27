"use client";

import { useEffect, useRef } from "react";

/**
 * The hero's background: five club lights sweeping through haze, drawn by
 * one small WebGL shader. No image or video is downloaded for it.
 *
 * - Drawn at a reduced resolution (the picture is soft by nature), and
 *   reduced again, once or twice, on a phone that cannot keep up. Paused
 *   while the hero is off screen or the tab is hidden.
 * - The lights lean towards a finger or the mouse.
 * - "Reduce motion": one still frame, no animation.
 * - No WebGL: the CSS gradient behind the canvas (lagos.css, .lg-light)
 *   is what shows.
 */

const VERT = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`;

const FRAG = `
precision highp float;
uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_ptr;

float hash(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    s += a * noise(p);
    p = p * 2.02 + vec2(13.1, 7.7);
    a *= 0.5;
  }
  return s;
}

float fbm3(vec2 p) {
  float s = 0.0;
  float a = 0.53;
  for (int i = 0; i < 3; i++) {
    s += a * noise(p);
    p = p * 2.02 + vec2(13.1, 7.7);
    a *= 0.5;
  }
  return s;
}

// One lamp: a soft cone from "o", aimed "dir" radians away from straight
// down, "w" wide, with smoke drifting along it.
float beam(vec2 p, vec2 o, float dir, float w, float seed) {
  vec2 d = p - o;
  float len = length(d);
  float ang = atan(d.x, -d.y);
  float x = (ang - dir) / w;
  float core = exp(-x * x);
  float smoke = fbm3(vec2(ang * 5.0 + seed, len * 2.2 - u_time * 0.11 + seed));
  float streak = 0.84 + 0.16 * sin(ang * 42.0 + seed * 9.0 + smoke * 5.0);
  float fall = 1.0 / (1.0 + len * len * 2.3);
  float near = smoothstep(0.02, 0.22, len);
  return core * fall * near * (0.3 + 1.15 * smoke) * streak;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  float asp = u_res.x / u_res.y;
  vec2 p = vec2((uv.x - 0.5) * asp, uv.y - 0.5);
  float t = u_time;
  float lean = (u_ptr.x - 0.5) * 0.6;
  float top = 0.62;
  float span = max(asp, 0.5) * 0.5;

  vec3 col = vec3(0.0);
  col += vec3(1.00, 0.48, 0.28) * 1.30 *
    beam(p, vec2(-0.92 * span, top), 0.52 + 0.30 * sin(t * 0.23) + lean, 0.13, 1.0);
  col += vec3(0.95, 0.12, 0.48) * 1.10 *
    beam(p, vec2(-0.42 * span, top + 0.04), 0.16 + 0.36 * sin(t * 0.17 + 1.7) + lean, 0.10, 2.0);
  col += vec3(1.00, 0.88, 0.70) * 0.95 *
    beam(p, vec2(0.02 * span, top + 0.02), 0.24 * sin(t * 0.29 + 0.6) + lean, 0.042, 3.0);
  col += vec3(0.40, 0.22, 1.00) * 1.20 *
    beam(p, vec2(0.46 * span, top + 0.05), -0.20 + 0.34 * sin(t * 0.19 + 3.1) + lean, 0.11, 4.0);
  col += vec3(1.00, 0.60, 0.34) * 1.15 *
    beam(p, vec2(0.94 * span, top), -0.54 + 0.28 * sin(t * 0.21 + 4.4) + lean, 0.14, 5.0);

  // The room's haze takes a little colour from everything.
  float haze = fbm(p * vec2(1.3, 2.0) + vec2(t * 0.02, -t * 0.03));
  col += vec3(0.22, 0.07, 0.11) * haze * smoothstep(-0.5, 0.6, p.y) * 0.55;

  // Dust in the air: specks that only show where a light catches them.
  vec2 dg = p * 44.0 + vec2(t * 0.22, -t * 0.5);
  vec2 di = floor(dg);
  vec2 df = fract(dg) - 0.5;
  float dr = hash(di);
  vec2 dj = (vec2(hash(di + 1.3), hash(di + 7.1)) - 0.5) * 0.7;
  float speck = smoothstep(0.10, 0.0, length(df - dj)) * step(0.80, dr);
  speck *= 0.5 + 0.5 * sin(t * (0.8 + dr * 2.6) + dr * 40.0);
  col += col * speck * 2.6;

  // A soft glow that follows the finger.
  vec2 q = vec2((u_ptr.x - 0.5) * asp, u_ptr.y - 0.5);
  float g = exp(-dot(p - q, p - q) * 9.0);
  col += vec3(1.0, 0.62, 0.42) * g * 0.10;

  col *= 0.86 + 0.14 * sin(t * 0.5);
  col = 1.0 - exp(-col * 1.9);
  col = pow(col, vec3(0.92));

  float v = smoothstep(1.3, 0.2, length(p * vec2(1.0 / max(asp, 0.6), 1.0)) * 1.55);
  col *= mix(0.5, 1.0, v);

  col += (hash(gl_FragCoord.xy + fract(t) * 100.0) - 0.5) / 96.0;
  gl_FragColor = vec4(col, 1.0);
}`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const sh = gl.createShader(type);
  if (!sh) return null;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    gl.deleteShader(sh);
    return null;
  }
  return sh;
}

export default function LightField() {
  const wrap = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const host = wrap.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;

    const gl = canvas.getContext("webgl", {
      antialias: false,
      alpha: false,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
      preserveDrawingBuffer: false,
    });
    if (!gl) return;

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    const prog = gl.createProgram();
    if (!vs || !fs || !prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );
    const loc = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "u_res");
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uPtr = gl.getUniformLocation(prog, "u_ptr");

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let running = false;
    let visible = true;
    let lost = false;
    let shown = false;
    const start = performance.now();
    // The lights start a little way into their sweep, where they cross well.
    const offset = 7.5;
    const target = { x: 0.5, y: 0.62 };
    const ptr = { x: 0.5, y: 0.62 };

    // How many canvas pixels per CSS pixel. Starts at the first step and
    // moves down a step if the first second of drawing is slow.
    const STEPS = [0.82, 0.6, 0.44];
    let step = 0;
    let frames = 0;
    let slowSince = 0;

    const resize = () => {
      const r = host.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      const scale = Math.min(STEPS[step], dpr);
      const w = Math.max(2, Math.round(r.width * scale));
      const h = Math.max(2, Math.round(r.height * scale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    const draw = (now: number) => {
      const t = still ? offset : offset + (now - start) / 1000;
      ptr.x += (target.x - ptr.x) * 0.045;
      ptr.y += (target.y - ptr.y) * 0.045;
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, t);
      gl.uniform2f(uPtr, ptr.x, ptr.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!shown) {
        shown = true;
        host.setAttribute("data-on", "");
      }
    };

    const loop = (now: number) => {
      if (!running) return;
      draw(now);
      // Judge the speed over 40 frames, after the first few have settled.
      // Under about 28 frames a second: draw fewer pixels and judge again.
      frames++;
      if (frames === 12) slowSince = now;
      if (frames === 52) {
        const perFrame = (now - slowSince) / 40;
        if (perFrame > 36 && step < STEPS.length - 1) {
          step++;
          resize();
        }
        frames = 0;
        if (step === STEPS.length - 1 || perFrame <= 36) frames = 1000;
      }
      raf = requestAnimationFrame(loop);
    };
    const play = () => {
      if (running || still || lost || !visible || document.hidden) return;
      running = true;
      // A pause must not count as slow frames.
      if (frames < 1000) frames = 0;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    resize();
    draw(performance.now());
    play();

    const ro = new ResizeObserver(() => {
      resize();
      if (!running && !lost) draw(performance.now());
    });
    ro.observe(host);

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible) play();
        else stop();
      },
      { threshold: 0 },
    );
    io.observe(host);

    const onVis = () => (document.hidden ? stop() : play());
    document.addEventListener("visibilitychange", onVis);

    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return;
      target.x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      target.y = Math.min(1, Math.max(0, 1 - (e.clientY - r.top) / r.height));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onMove, { passive: true });

    const onLost = (e: Event) => {
      e.preventDefault();
      lost = true;
      stop();
      host.removeAttribute("data-on");
    };
    canvas.addEventListener("webglcontextlost", onLost);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onMove);
      canvas.removeEventListener("webglcontextlost", onLost);
    };
  }, []);

  return (
    <div ref={wrap} className="lg-light" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
