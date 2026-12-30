"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

/**
 * "Sunset / Sunrise" dithered-grid gradient (21st.dev, by demonstrikk).
 *
 * A coarse grid of square cells samples the palette with Bayer ordered
 * dithering. The canvas is only as big as the grid (≈1–2k cells) and is
 * stretched with `image-rendering: pixelated`, so it costs almost no CPU.
 * Animation: a sine sweep slides the ramp along the diagonal; every
 * modulation is written as f(ph) - f(0), so it is exactly 0 at ph = 0.
 */

const PALETTE: [number, number, number][] = [
  [0x3a, 0x2c, 0x6e], // Plum   0%
  [0xc4, 0x74, 0x9b], // Rose  33%
  [0xf6, 0xb9, 0x8a], // Peach 67%
  [0xfb, 0xe6, 0xb8], // Butter 100%
];
const STOPS = [0, 0.33, 0.67, 1];
const IRIS: [number, number, number] = [0x49, 0x3d, 0x53]; // Iris (edges / vignette tint)

const AMT = 0.7; // motionAmount
const DIR = -1; // motionReverse
const SPEED = 1.0; // speed 100
const ANGLE = (78 * Math.PI) / 180; // pixelAngle
const SCALE = 0.68;
const WAVE = 0.12;
const DISTORT = 0.28;
const GRAIN = 0.7;
const VIGNETTE = 0.8;
const DITHER = 0.5;
const LEVELS = 12;
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

function samplePalette(v: number, out: [number, number, number]) {
  const t = v < 0 ? 0 : v > 1 ? 1 : v;
  let i = 0;
  while (i < STOPS.length - 2 && t > STOPS[i + 1]) i++;
  const k = (t - STOPS[i]) / (STOPS[i + 1] - STOPS[i]);
  const a = PALETTE[i];
  const b = PALETTE[i + 1];
  out[0] = a[0] + (b[0] - a[0]) * k;
  out[1] = a[1] + (b[1] - a[1]) * k;
  out[2] = a[2] + (b[2] - a[2]) * k;
}

export function SunsetGradient({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  // false on the server / first paint, then true unless the user prefers reduced motion
  const animate = useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );

  useEffect(() => {
    if (!animate) return;
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let cols = 0;
    let rows = 0;
    let noise = new Float32Array(0);
    let img: ImageData | null = null;
    let raf = 0;
    let visible = true;
    let last = 0;
    const start = performance.now();
    const rgb: [number, number, number] = [0, 0, 0];

    const layout = () => {
      const w = canvas.clientWidth || 1;
      const h = canvas.clientHeight || 1;
      const cell = Math.min(36, Math.max(16, w / 44)); // coarse square cells
      cols = Math.max(8, Math.ceil(w / cell));
      rows = Math.max(8, Math.ceil(h / cell));
      canvas.width = cols;
      canvas.height = rows;
      img = ctx.createImageData(cols, rows);
      noise = new Float32Array(cols * rows);
      let s = 1; // seed 1
      for (let i = 0; i < noise.length; i++) {
        s = (s * 1664525 + 1013904223) >>> 0;
        noise[i] = s / 4294967296 - 0.5;
      }
    };

    const draw = (tSec: number) => {
      if (!img) return;
      const ph = tSec * SPEED;
      const spin = ph * DIR;
      const aspect = cols / rows;
      const dx = Math.cos(ANGLE);
      const dy = Math.sin(ANGLE);
      const L = (aspect * Math.abs(dx) + Math.abs(dy)) * SCALE;
      // sine sweep along the diagonal: exactly 0 at ph = 0
      const slide = Math.sin(spin * 0.9) * 0.5 * AMT;
      const data = img.data;

      for (let j = 0; j < rows; j++) {
        const y = (j + 0.5) / rows;
        for (let i = 0; i < cols; i++) {
          const x = (i + 0.5) / cols;
          const px = (x - 0.5) * aspect;
          const py = y - 0.5;

          // wave + distortion: static shape + motion term that is 0 at ph = 0
          const wv =
            WAVE *
            0.25 *
            (Math.sin(px * 7 + 0.6) + (Math.sin(px * 7 + 0.6 + spin * 0.6) - Math.sin(px * 7 + 0.6)));
          const ds =
            DISTORT *
            0.12 *
            (Math.sin(py * 5 + 0.7) + (Math.sin(py * 5 + 0.7 + spin * 0.45) - Math.sin(py * 5 + 0.7)));

          let v = (px * dx + py * dy) / L + 0.5 + slide + wv + ds;

          // Bayer ordered dither
          const b = BAYER[(j & 3) * 4 + (i & 3)] / 16 - 0.5;
          v = Math.floor((v + (b * DITHER) / LEVELS) * LEVELS + 0.5) / LEVELS;

          samplePalette(v, rgb);
          // Iris tint toward the far end of the ramp
          const iris = v > 1 ? Math.min(1, (v - 1) * 2) : 0;
          // vignette (edges darker) + grain
          const rx = x - 0.5;
          const ry = y - 0.5;
          const d = Math.sqrt(rx * rx + ry * ry) * 1.414;
          const vg = 1 - VIGNETTE * 0.64 * Math.max(0, (d - 0.52) / 0.48);
          const g = 1 + noise[j * cols + i] * GRAIN * 0.22;
          const o = (j * cols + i) * 4;
          data[o] = (rgb[0] * (1 - iris) + IRIS[0] * iris) * vg * g;
          data[o + 1] = (rgb[1] * (1 - iris) + IRIS[1] * iris) * vg * g;
          data[o + 2] = (rgb[2] * (1 - iris) + IRIS[2] * iris) * vg * g;
          data[o + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible || document.hidden) return;
      if (now - last < 33) return; // ~30 fps cap
      last = now;
      draw((now - start) / 1000);
    };

    layout();
    draw(0);
    raf = requestAnimationFrame(frame);

    const ro = new ResizeObserver(() => {
      layout();
      draw((performance.now() - start) / 1000);
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [animate]);

  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {/* Static CSS version: SSR / reduced-motion fallback */}
      <div className="gradient-sunset absolute inset-0" />
      {animate && (
        <canvas
          ref={ref}
          className="absolute inset-0 h-full w-full"
          style={{ imageRendering: "pixelated" }}
        />
      )}
      {/* Scrim keeps text readable: black in dark mode, cream in light mode */}
      <div className="absolute inset-0 bg-[#0a0a0a]/55 [.light_&]:bg-[#fff7ed]/70" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--ink-950)]" />
    </div>
  );
}
