"use client";

import { useEffect, useRef, useState } from "react";
import { PRISM_FRAGMENT_SHADER } from "./prism-shader-source";

/**
 * "Prism Crystal Facets" (Silk flow shader, 21st.dev / @moonshot) as a hero background.
 * Plain WebGL1, one fullscreen triangle, no libraries. It renders at a reduced
 * resolution (the output is soft and sits under a scrim), runs at ~30 fps, and
 * pauses when the tab is hidden or the canvas is off-screen.
 */

const VERT = `attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }`;

// Palette, low → high: #0B0F1A, #312E81, #6366F1, #C7D2FE, #FFFFFF (5 used of 8 slots)
const COLORS = new Float32Array([
  0.043, 0.059, 0.102,
  0.192, 0.18, 0.506,
  0.388, 0.4, 0.945,
  0.78, 0.824, 0.996,
  1.0, 1.0, 1.0,
  0, 0, 0,
  0, 0, 0,
  0, 0, 0,
]);

const RENDER_SCALE = 0.6; // fraction of CSS pixels (DPR capped well below 2 for performance)
const MAX_PIXELS = 1_100_000;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    console.warn("Prism shader compile error:", gl.getShaderInfoLog(s));
    gl.deleteShader(s);
    return null;
  }
  return s;
}

export function PrismShader({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", {
      antialias: false,
      alpha: false,
      powerPreference: "low-power",
    });
    if (!gl) {
      setFailed(true);
      return;
    }

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, PRISM_FRAGMENT_SHADER);
    const prog = gl.createProgram();
    if (!vs || !fs || !prog) {
      setFailed(true);
      return;
    }
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.warn("Prism shader link error:", gl.getProgramInfoLog(prog));
      setFailed(true);
      return;
    }
    gl.useProgram(prog);

    // Fullscreen triangle
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u = (n: string) => gl.getUniformLocation(prog, n);
    const uColors = u("u_colors");
    const uScene = u("u_scene");
    const uShape = u("u_shape");
    const uSurface = u("u_surface");
    const uFinish = u("u_finish");
    const uTransform = u("u_transform");
    const uSpace = u("u_space");
    const uCursor = u("u_cursor");

    // Static uniforms, exactly as in the shader header
    gl.uniform3fv(uColors, COLORS);
    gl.uniform4f(uShape, 1.5, 0.4, 0.5, 0.0);
    gl.uniform4f(uSurface, 2.4, 1.05, 0.0, 1.0);
    gl.uniform4f(uFinish, 0.0, 0.0, 0.0, 0.03);
    gl.uniform4f(uTransform, 1.0, 0.0, 0.0, 1.0); // seed, rotate, drift, OKLab on
    gl.uniform4f(uSpace, 0.0, 0.0, 0.0, 0.0); // pointer fixed: cursor off
    gl.uniform4f(uCursor, 0.0, 4.0, 0.0, 0.46); // presence 0

    let w = 1;
    let h = 1;
    const resize = () => {
      const cw = canvas.clientWidth || 1;
      const ch = canvas.clientHeight || 1;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      let s = Math.min(dpr, 1) * RENDER_SCALE;
      if (cw * ch * s * s > MAX_PIXELS) s = Math.sqrt(MAX_PIXELS / (cw * ch));
      w = Math.max(2, Math.round(cw * s));
      h = Math.max(2, Math.round(ch * s));
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    };

    let raf = 0;
    let visible = true;
    let last = 0;
    let running = true;
    const start = performance.now();

    const draw = (now: number) => {
      const t = ((now - start) / 1000) * 1.52; // speed 75
      gl.uniform4f(uScene, w, h, t, 5.0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const frame = (now: number) => {
      if (!running) return;
      raf = requestAnimationFrame(frame);
      if (!visible || document.hidden) return;
      if (now - last < 33) return; // ~30 fps
      last = now;
      draw(now);
    };

    const onLost = (e: Event) => {
      e.preventDefault();
      running = false;
      cancelAnimationFrame(raf);
      setFailed(true);
    };
    canvas.addEventListener("webglcontextlost", onLost);

    resize();
    draw(performance.now());
    raf = requestAnimationFrame(frame);

    const ro = new ResizeObserver(() => {
      resize();
      draw(performance.now());
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(canvas);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("webglcontextlost", onLost);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [reduced]);

  const showCanvas = !reduced && !failed;

  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {/* Static dark-indigo fallback: first paint, reduced motion, or no WebGL */}
      <div className="prism-fallback absolute inset-0" />
      {showCanvas && <canvas ref={ref} className="absolute inset-0 h-full w-full" />}
      {/* Scrim: black in dark mode, cream in light mode, so text stays readable */}
      <div className="absolute inset-0 bg-[#0a0a0a]/50 [.light_&]:bg-[#fff7ed]/72" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--ink-950)]" />
    </div>
  );
}
