"use client";

import { useEffect, useRef } from "react";

/**
 * Fondo "pintura al óleo": un shader de ruido con domain warping (estilo mármol)
 * que cambia de paleta y se desplaza con el scroll. Se dibuja a baja resolución
 * y se escala con CSS, corre a ~30 fps, se pausa con la pestaña oculta y queda
 * quieto con prefers-reduced-motion.
 */

const VERT = `
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`;

const FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uRes;
uniform float uTime;
uniform float uScroll;
uniform vec2 uMouse;
uniform float uOctaves;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 r = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 5; i++) {
    if (float(i) >= uOctaves) break;
    v += a * noise(p);
    p = r * p * 2.03 + 11.7;
    a *= 0.5;
  }
  return v;
}

// Cuatro "cuadros": cada tramo del scroll tiene su paleta.
void palette(float k, out vec3 base, out vec3 c1, out vec3 c2, out vec3 c3) {
  // 0: nocturno ultramar + lima
  vec3 b0 = vec3(0.03, 0.035, 0.07), a0 = vec3(0.10, 0.16, 0.45), d0 = vec3(0.55, 0.72, 0.12), e0 = vec3(0.85, 0.55, 0.30);
  // 1: carmín y ocre
  vec3 b1 = vec3(0.06, 0.02, 0.03), a1 = vec3(0.55, 0.08, 0.12), d1 = vec3(0.85, 0.60, 0.20), e1 = vec3(0.20, 0.25, 0.55);
  // 2: verde agua y oro
  vec3 b2 = vec3(0.01, 0.05, 0.05), a2 = vec3(0.04, 0.35, 0.36), d2 = vec3(0.90, 0.72, 0.30), e2 = vec3(0.60, 0.15, 0.30);
  // 3: violeta y lima
  vec3 b3 = vec3(0.04, 0.02, 0.06), a3 = vec3(0.32, 0.12, 0.50), d3 = vec3(0.70, 0.90, 0.20), e3 = vec3(0.95, 0.45, 0.35);

  float t = clamp(k, 0.0, 1.0) * 3.0;
  float w0 = clamp(1.0 - abs(t - 0.0), 0.0, 1.0);
  float w1 = clamp(1.0 - abs(t - 1.0), 0.0, 1.0);
  float w2 = clamp(1.0 - abs(t - 2.0), 0.0, 1.0);
  float w3 = clamp(1.0 - abs(t - 3.0), 0.0, 1.0);
  base = b0 * w0 + b1 * w1 + b2 * w2 + b3 * w3;
  c1 = a0 * w0 + a1 * w1 + a2 * w2 + a3 * w3;
  c2 = d0 * w0 + d1 * w1 + d2 * w2 + d3 * w3;
  c3 = e0 * w0 + e1 * w1 + e2 * w2 + e3 * w3;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / min(uRes.x, uRes.y);
  p *= 1.6;
  p.y -= uScroll * 4.0;

  // El puntero arremolina la pintura cerca suyo.
  vec2 m = (uMouse - 0.5) * vec2(uRes.x / min(uRes.x, uRes.y), uRes.y / min(uRes.x, uRes.y)) * 1.6;
  m.y -= uScroll * 4.0;
  vec2 dm = p - m;
  float infl = exp(-dot(dm, dm) * 2.5);
  float ang = infl * 1.2;
  p = m + mat2(cos(ang), -sin(ang), sin(ang), cos(ang)) * dm;

  float t = uTime * 0.045;
  vec2 q = vec2(fbm(p + vec2(0.0, 0.0) + t), fbm(p + vec2(5.2, 1.3) - t));
  vec2 r = vec2(fbm(p + 3.6 * q + vec2(1.7, 9.2) + 1.3 * t),
                fbm(p + 3.6 * q + vec2(8.3, 2.8) - 1.1 * t));
  float f = fbm(p + 3.6 * r);

  vec3 base, c1, c2, c3;
  palette(uScroll, base, c1, c2, c3);

  vec3 col = base;
  col = mix(col, c1, clamp(f * f * 3.2, 0.0, 1.0));
  col = mix(col, c3, clamp(length(q) * length(q) * 0.45, 0.0, 0.55));
  col = mix(col, c2, smoothstep(0.5, 0.85, r.x) * 0.7);
  // Filamentos claros, como el veteado del papel marmolado.
  col = mix(col, c2, smoothstep(0.9, 1.0, abs(sin(f * 18.0 + r.x * 6.0))) * 0.35 * smoothstep(0.35, 0.75, f));

  // Vetas de pincel y algo de relieve (impasto).
  float vein = sin(f * 38.0 + r.y * 12.0);
  col += 0.035 * vein * (0.4 + f);
  col *= 0.75 + 0.5 * smoothstep(0.3, 0.9, f);

  // Viñeta para que el centro y el texto queden legibles.
  float vig = 1.0 - smoothstep(0.2, 1.25, length(uv - 0.5) * 1.6);
  col *= mix(0.45, 1.0, vig);

  gl_FragColor = vec4(col, 1.0);
}
`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    console.warn(gl.getShaderInfoLog(s));
    return null;
  }
  return s;
}

export function ArtBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // La posición del scroll también tiñe el respaldo CSS (cuando no hay WebGL).
  useEffect(() => {
    const root = document.documentElement;
    let ticking = false;
    const update = () => {
      ticking = false;
      const max = root.scrollHeight - window.innerHeight;
      root.style.setProperty("--sp", String(max > 0 ? window.scrollY / max : 0));
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", {
      antialias: false,
      depth: false,
      stencil: false,
      alpha: false,
      powerPreference: "low-power",
    });
    if (!gl) return;

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "uRes");
    const uTime = gl.getUniformLocation(prog, "uTime");
    const uScroll = gl.getUniformLocation(prog, "uScroll");
    const uMouse = gl.getUniformLocation(prog, "uMouse");
    const uOctaves = gl.getUniformLocation(prog, "uOctaves");

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const small = window.matchMedia("(max-width: 768px)");

    let scrollTarget = 0;
    let scroll = 0;
    const mouseTarget = { x: 0.5, y: 0.5 };
    const mouse = { x: 0.5, y: 0.5 };

    const readScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scrollTarget = max > 0 ? window.scrollY / max : 0;
    };

    const resize = () => {
      const scale = small.matches ? 0.33 : 0.5;
      const w = Math.max(1, Math.round(window.innerWidth * scale));
      const h = Math.max(1, Math.round(window.innerHeight * scale));
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
      gl.uniform2f(uRes, w, h);
      gl.uniform1f(uOctaves, small.matches ? 4 : 5);
    };

    const start = performance.now();
    let raf = 0;
    let last = 0;

    const draw = (now: number) => {
      scroll += (scrollTarget - scroll) * 0.06;
      mouse.x += (mouseTarget.x - mouse.x) * 0.05;
      mouse.y += (mouseTarget.y - mouse.y) * 0.05;
      gl.uniform1f(uTime, reduce.matches ? 12 : (now - start) / 1000);
      gl.uniform1f(uScroll, scroll);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (now - last < 33) return; // ~30 fps alcanza para una pintura que fluye
      last = now;
      draw(now);
    };

    const startLoop = () => {
      cancelAnimationFrame(raf);
      if (reduce.matches) {
        scroll = scrollTarget;
        draw(performance.now());
        return;
      }
      raf = requestAnimationFrame(loop);
    };

    const onScroll = () => {
      readScroll();
      if (reduce.matches) {
        scroll = scrollTarget;
        draw(performance.now());
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouseTarget.x = e.clientX / window.innerWidth;
      mouseTarget.y = 1 - e.clientY / window.innerHeight;
    };
    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else if (!gl.isContextLost()) startLoop();
    };
    const onResize = () => {
      resize();
      readScroll();
      if (reduce.matches) draw(performance.now());
    };

    resize();
    readScroll();
    scroll = scrollTarget;
    startLoop();
    canvas.dataset.ready = "";

    // Si el navegador libera la GPU, se corta la animación y queda el respaldo CSS.
    const onLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(raf);
      delete canvas.dataset.ready;
    };
    canvas.addEventListener("webglcontextlost", onLost);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    reduce.addEventListener("change", startLoop);

    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener("webglcontextlost", onLost);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", onVisibility);
      reduce.removeEventListener("change", startLoop);
    };
  }, []);

  return (
    <div aria-hidden className="art-bg pointer-events-none fixed inset-0 -z-10">
      <canvas ref={canvasRef} className="art-canvas absolute inset-0 size-full" />
      <div className="art-blobs absolute inset-0">
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="art-scrim absolute inset-0" />
      <div className="art-grain absolute inset-0" />
    </div>
  );
}
