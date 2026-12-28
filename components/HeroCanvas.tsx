"use client";

import { useEffect, useRef } from "react";

const VERT = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAG = `
precision mediump float;

uniform vec2 u_res;
uniform vec2 u_mouse;
uniform float u_time;
uniform float u_scroll;
uniform float u_section;
uniform float u_reduced;
uniform float u_aspect;

mat2 rot(float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c);
}

float hash21(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float sdSegment(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0);
  return length(pa - ba * h);
}

float stroke(float d, float w) {
  return smoothstep(w, 0.0, abs(d));
}

vec2 iso(vec2 p) {
  return vec2(p.x - p.y, (p.x + p.y) * 0.5);
}

float isoCube(vec2 p, float flip) {
  float s = flip > 0.5 ? -1.0 : 1.0;
  vec2 t  = vec2(0.0, 0.30 * s);
  vec2 l  = vec2(-0.26, 0.15 * s);
  vec2 r  = vec2(0.26, 0.15 * s);
  vec2 m  = vec2(0.0, 0.0);
  vec2 bl = vec2(-0.26, -0.15 * s);
  vec2 br = vec2(0.26, -0.15 * s);
  vec2 b  = vec2(0.0, -0.30 * s);
  float d = sdSegment(p, t, l);
  d = min(d, sdSegment(p, t, r));
  d = min(d, sdSegment(p, l, m));
  d = min(d, sdSegment(p, r, m));
  d = min(d, sdSegment(p, l, bl));
  d = min(d, sdSegment(p, r, br));
  d = min(d, sdSegment(p, bl, b));
  d = min(d, sdSegment(p, br, b));
  return d;
}

float penroseBars(vec2 p) {
  float d1 = sdSegment(p, vec2(-0.02, 0.70), vec2(-0.72, -0.35)) - 0.105;
  float d2 = sdSegment(p, vec2(-0.54, -0.42), vec2(0.54, -0.42)) - 0.097;
  float d3 = sdSegment(p, vec2(0.72, -0.35), vec2(0.02, 0.70)) - 0.105;
  return min(d1, min(d2, d3));
}

float penroseEdges(vec2 p) {
  float d = penroseBars(p);
  return max(stroke(d, 0.018), stroke(d + 0.055, 0.012) * 0.7);
}

vec2 penroseUv(vec2 uv, float t, float scroll, float section) {
  float compact = 1.0 - smoothstep(0.92, 1.18, u_aspect);
  float portrait = 1.0 - smoothstep(0.52, 0.78, u_aspect);
  float narrow = 1.0 - smoothstep(0.40, 0.52, u_aspect);
  float xOff = mix(0.0, 0.32, smoothstep(1.05, 1.4, u_aspect));
  xOff = mix(xOff, 0.0, compact);
  float yOff = mix(-0.12, 0.0, smoothstep(0.75, 1.2, u_aspect));
  yOff = mix(yOff, 0.08, compact);
  float size = mix(0.74, 0.58, smoothstep(0.7, 1.35, u_aspect));
  size = mix(size, 0.46, compact);
  size = mix(size, 0.44, portrait);
  size = mix(size, 0.42, narrow);
  size *= mix(1.0, 0.92, scroll);

  float motion = mix(1.0, 0.18, u_reduced);
  float necker = smoothstep(0.22, 0.48, scroll) * (1.0 - smoothstep(0.70, 0.94, scroll));
  float rotA = (0.06 * sin(t * 0.13) + scroll * 0.62 + section * 0.07) * motion;
  vec2 q = uv - vec2(xOff + (scroll - 0.35) * 0.05 * motion, yOff + scroll * 0.12 * motion);
  q = rot(rotA) * (q / size);
  q.y *= mix(1.0, -1.0, necker * motion);
  q.x *= mix(1.0, 0.94, necker * 0.65 * motion);
  return q;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / min(u_res.x, u_res.y);
  vec2 mouse = (u_mouse - 0.5 * u_res) / min(u_res.x, u_res.y);
  float t = mix(u_time, 0.0, u_reduced);
  float scroll = mix(u_scroll, u_scroll * 0.22, u_reduced);
  float section = mix(u_section, u_section * 0.22, u_reduced);

  vec2 delta = uv - mouse;
  float r = length(delta);
  float infl = smoothstep(0.46, 0.0, r);
  infl *= infl;
  vec2 dir = delta / max(r, 1e-4);
  float bend = infl * mix(0.092, 0.03, u_reduced);
  vec2 uvG = uv + dir * bend;

  vec3 col = vec3(0.0275, 0.0314, 0.0431);
  vec2 p = uvG;
  p.y += scroll * 0.26;
  p.x += (section - 2.0) * 0.018;
  p += 0.018 * vec2(sin(t * 0.11), cos(t * 0.09));

  float cubeFlip = step(0.5, hash21(floor(iso(p * 5.4)) + 3.1 + floor(scroll * 5.0)));
  vec2 ip = iso(p * 5.4);
  vec2 cell = fract(ip) - 0.5;
  vec2 id = floor(ip);
  float cubes = stroke(isoCube(cell * 1.08, cubeFlip), 0.018);
  col += vec3(0.50, 0.58, 0.68) * cubes * (0.34 + 0.18 * hash21(id));

  vec2 q = penroseUv(uvG, t, scroll, section);
  float pen = penroseEdges(q);
  col += vec3(0.78, 0.84, 0.92) * pen * mix(0.82, 0.58, scroll);

  float a1 = 0.42 + t * 0.025 + scroll * 0.22;
  float a2 = 0.475 + 0.012 * sin(t * 0.17) + mouse.x * 0.04 + scroll * 0.10;
  float g1 = sin((rot(a1) * p).x * 86.0 + t * 0.35);
  float g2 = sin((rot(a2) * p).x * 86.0 - t * 0.22);
  float g3 = sin((rot(a1 + 1.12) * p).x * 78.0 - t * 0.18);
  col += vec3(0.28, 0.34, 0.42) * (g1 * g2) * 0.34;
  col += vec3(0.20, 0.26, 0.34) * (g2 * g3) * 0.20;

  if (infl > 0.04 && u_reduced < 0.5) {
    float penR = penroseEdges(penroseUv(uv + dir * bend * 1.10, t, scroll, section));
    float penB = penroseEdges(penroseUv(uv + dir * bend * 0.90, t, scroll, section));
    col.r = mix(col.r, col.r + penR * 0.55, infl);
    col.b = mix(col.b, col.b + penB * 0.45, infl);
  }

  float vig = smoothstep(1.25, 0.25, length(uv * vec2(0.85, 1.0)));
  col *= mix(0.55, 1.0, vig);
  col *= mix(1.0, 0.42, smoothstep(0.55, -0.35, uv.x));
  col += vec3(0.55, 0.70, 0.82) * infl * 0.08 * (0.35 + 0.65 * (1.0 - r));

  gl_FragColor = vec4(col, 1.0);
}
`;

function compile(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

const SECTION_IDS = ["top", "products", "services", "studio", "contact"] as const;

function readSectionProgress() {
  const marker = window.innerHeight * 0.38;
  let progress = 0;
  for (let i = 0; i < SECTION_IDS.length; i += 1) {
    const node = document.getElementById(SECTION_IDS[i]);
    if (!node) continue;
    const top = node.getBoundingClientRect().top;
    if (top <= marker) progress = i;
    const next = SECTION_IDS[i + 1]
      ? document.getElementById(SECTION_IDS[i + 1])
      : null;
    if (next) {
      const nextTop = next.getBoundingClientRect().top;
      if (top <= marker && nextTop > marker) {
        const span = Math.max(nextTop - top, 1);
        progress = i + (marker - top) / span;
      }
    }
  }
  return progress;
}

function drawFallback(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  mouseX: number,
  mouseY: number,
  scroll: number,
  reduced: boolean,
) {
  ctx.fillStyle = "#07080B";
  ctx.fillRect(0, 0, width, height);

  const t = reduced ? 0 : time;
  const portrait = width / Math.max(height, 1) < 1.05;
  ctx.save();
  ctx.translate(
    width * (portrait ? 0.5 : 0.62),
    height * (portrait ? 0.38 : 0.48) + scroll * 36,
  );
  ctx.rotate(0.04 * Math.sin(t * 0.2) + scroll * 0.35);
  ctx.strokeStyle = "rgba(210, 220, 232, 0.55)";
  ctx.lineWidth = 1.25;
  const s = Math.min(width, height) * (portrait ? 0.18 : 0.22);
  const drawPenrose = (scale: number) => {
    ctx.beginPath();
    ctx.moveTo(0, -s * scale);
    ctx.lineTo(-s * 0.92 * scale, s * 0.58 * scale);
    ctx.lineTo(s * 0.92 * scale, s * 0.58 * scale);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.62 * scale);
    ctx.lineTo(-s * 0.58 * scale, s * 0.36 * scale);
    ctx.lineTo(s * 0.58 * scale, s * 0.36 * scale);
    ctx.closePath();
    ctx.stroke();
  };
  drawPenrose(1);
  ctx.globalAlpha = 0.35;
  ctx.translate(s * 0.7, s * 0.45);
  drawPenrose(0.45);
  ctx.restore();

  ctx.save();
  ctx.globalAlpha = 0.12;
  ctx.strokeStyle = "#9eb0c4";
  ctx.lineWidth = 1;
  const angle = 0.42 + t * 0.02 + scroll * 0.12;
  for (let i = -40; i < 80; i += 1) {
    ctx.beginPath();
    const x = i * 14;
    ctx.moveTo(x, 0);
    ctx.lineTo(x + Math.tan(angle) * height, height);
    ctx.stroke();
  }
  ctx.globalAlpha = 0.1;
  const angle2 = angle + 0.06;
  for (let i = -40; i < 80; i += 1) {
    ctx.beginPath();
    const x = i * 14;
    ctx.moveTo(x, 0);
    ctx.lineTo(x + Math.tan(angle2) * height, height);
    ctx.stroke();
  }
  ctx.restore();

  const grd = ctx.createRadialGradient(
    mouseX,
    mouseY,
    8,
    mouseX,
    mouseY,
    Math.min(width, height) * 0.28,
  );
  grd.addColorStop(0, "rgba(170, 200, 220, 0.10)");
  grd.addColorStop(1, "rgba(7, 8, 11, 0)");
  ctx.fillStyle = grd;
  ctx.fillRect(0, 0, width, height);
}

export function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: 0.5, y: 0.5, px: 0, py: 0 };
    let scrollTarget = 0;
    let sectionTarget = 0;
    let scroll = 0;
    let section = 0;
    let raf = 0;
    let running = true;
    let last = performance.now();
    let time = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      const cssW = parent?.clientWidth ?? window.innerWidth;
      const cssH = parent?.clientHeight ?? window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(cssW * dpr));
      canvas.height = Math.max(1, Math.floor(cssH * dpr));
      canvas.style.width = `${cssW}px`;
      canvas.style.height = `${cssH}px`;
      mouse.px = mouse.x * canvas.width;
      mouse.py = (1 - mouse.y) * canvas.height;
    };

    const onPointer = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = (event.clientX - rect.left) / Math.max(rect.width, 1);
      mouse.y = (event.clientY - rect.top) / Math.max(rect.height, 1);
      mouse.px = mouse.x * canvas.width;
      mouse.py = (1 - mouse.y) * canvas.height;
    };

    const onScroll = () => {
      const max = Math.max(document.body.scrollHeight - window.innerHeight, 1);
      scrollTarget = window.scrollY / max;
      sectionTarget = readSectionProgress();
      document.documentElement.style.setProperty(
        "--scroll",
        scrollTarget.toFixed(4),
      );
    };

    resize();
    onScroll();
    scroll = scrollTarget;
    section = sectionTarget;
    mouse.px = canvas.width * 0.62;
    mouse.py = canvas.height * 0.48;

    const observer = new ResizeObserver(() => resize());
    if (canvas.parentElement) observer.observe(canvas.parentElement);
    window.addEventListener("resize", resize);
    window.visualViewport?.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    const gl = canvas.getContext("webgl", {
      antialias: false,
      alpha: false,
      depth: false,
      stencil: false,
      powerPreference: "high-performance",
    });

    let useWebGL = false;
    let program: WebGLProgram | null = null;
    let buffer: WebGLBuffer | null = null;
    let uniforms: Record<string, WebGLUniformLocation | null> = {};

    if (gl) {
      const vs = compile(gl, gl.VERTEX_SHADER, VERT);
      const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
      if (vs && fs) {
        program = gl.createProgram();
        if (program) {
          gl.attachShader(program, vs);
          gl.attachShader(program, fs);
          gl.bindAttribLocation(program, 0, "a_pos");
          gl.linkProgram(program);
          if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
            useWebGL = true;
            buffer = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
            gl.bufferData(
              gl.ARRAY_BUFFER,
              new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
              gl.STATIC_DRAW,
            );
            uniforms = {
              res: gl.getUniformLocation(program, "u_res"),
              mouse: gl.getUniformLocation(program, "u_mouse"),
              time: gl.getUniformLocation(program, "u_time"),
              scroll: gl.getUniformLocation(program, "u_scroll"),
              section: gl.getUniformLocation(program, "u_section"),
              reduced: gl.getUniformLocation(program, "u_reduced"),
              aspect: gl.getUniformLocation(program, "u_aspect"),
            };
          }
        }
      }
    }

    const ctx2d = useWebGL ? null : canvas.getContext("2d");

    const tick = (now: number) => {
      if (!running) return;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!reduced) time += dt;

      const ease = reduced ? 1 : 1 - Math.pow(0.001, dt);
      scroll += (scrollTarget - scroll) * ease;
      section += (sectionTarget - section) * ease;

      if (useWebGL && gl && program) {
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.useProgram(program);
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.enableVertexAttribArray(0);
        gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
        gl.uniform2f(uniforms.res, canvas.width, canvas.height);
        gl.uniform2f(uniforms.mouse, mouse.px, mouse.py);
        gl.uniform1f(uniforms.time, time);
        gl.uniform1f(uniforms.scroll, scroll);
        gl.uniform1f(uniforms.section, section);
        gl.uniform1f(uniforms.reduced, reduced ? 1 : 0);
        gl.uniform1f(
          uniforms.aspect,
          canvas.width / Math.max(canvas.height, 1),
        );
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      } else if (ctx2d) {
        const dpr = canvas.width / Math.max(canvas.clientWidth, 1);
        ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
        drawFallback(
          ctx2d,
          canvas.clientWidth,
          canvas.clientHeight,
          time,
          mouse.x * canvas.clientWidth,
          mouse.y * canvas.clientHeight,
          scroll,
          reduced,
        );
      }

      raf = window.requestAnimationFrame(tick);
    };

    raf = window.requestAnimationFrame(tick);

    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        window.cancelAnimationFrame(raf);
      } else if (!running) {
        running = true;
        last = performance.now();
        raf = window.requestAnimationFrame(tick);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      running = false;
      window.cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.visualViewport?.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      if (gl && program) gl.deleteProgram(program);
      if (gl && buffer) gl.deleteBuffer(buffer);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="hero-canvas"
      aria-hidden="true"
    />
  );
}
