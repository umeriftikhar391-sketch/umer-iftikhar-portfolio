"use client";

// The site's signature: one field of dots, drawn on a 2D canvas.
//  - scene "stream": clicks drift in at random, most fade away, and the buyers join a rising line. The pointer pulls dots in.
//  - scene "process": the same dots rebuild into a different shape for each step (0 leaking grid, 1 target, 2 funnel, 3 bars).
// Decorative only (aria-hidden). Starts after the page is idle, stops when offscreen or the tab is hidden,
// and draws a single still frame under prefers-reduced-motion.
import { useEffect, useRef } from "react";
import { afterLoadIdle } from "@/lib/idle";

type Dot = { a: number; b: number; c: number; t: number; x: number; y: number; ox: number; oy: number; r: number; buyer: boolean; i: number; v: number; bar: number };
type Target = [x: number, y: number, red: number, size: number];

const BARS = Array.from({ length: 9 }, (_, j) => 0.16 + 0.82 * Math.pow(j / 8, 1.6));
const BAR_SUM = BARS.reduce((s, h) => s + h, 0);
const smooth = (a: number, b: number, v: number) => { const k = Math.min(1, Math.max(0, (v - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

function pickBar(v: number) {
  let left = v * BAR_SUM;
  for (let j = 0; j < BARS.length; j++) { left -= BARS[j]; if (left <= 0) return j; }
  return BARS.length - 1;
}

export default function Signal({ scene, step = 0, tone = "dark", density = 1 }: { scene: "stream" | "process"; step?: number; tone?: "dark" | "light"; density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const stepRef = useRef(step);
  const redraw = useRef<() => void>(() => {});
  useEffect(() => { stepRef.current = step; redraw.current(); }, [step]);

  useEffect(() => {
    const cv = ref.current;
    const g = cv?.getContext("2d");
    if (!cv || !g) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const base = tone === "dark" ? "#f5f2ec" : "#141414";
    const red = "#e53935";
    // Pre-rendered dots: one drawImage per dot is far cheaper than building an arc path per dot.
    const sprite = (color: string) => {
      const s = document.createElement("canvas");
      s.width = s.height = 16;
      const c = s.getContext("2d")!;
      c.fillStyle = color;
      c.arc(8, 8, 8, 0, 6.2832);
      c.fill();
      return s;
    };
    const baseDot = sprite(base), redDot = sprite(red);
    const small = window.innerWidth < 700;
    const frame = small ? 1000 / 31 : 0; // phones: ~30fps saves battery and main-thread time
    let W = 0, H = 0, dots: Dot[] = [], raf = 0, last = 0, time = 0, visible = false, ready = false;
    const pointer = { x: -9999, y: -9999 };

    const seed = () => {
      const count = Math.round((W < 700 ? 240 : 850) * density);
      dots = Array.from({ length: count }, (_, i) => {
        const a = Math.random(), b = Math.random(), c = Math.random();
        return { a, b, c, t: Math.random(), x: a * W, y: b * H, ox: 0, oy: 0, r: 0, buyer: c < 0.42, i, v: c, bar: pickBar(a) };
      });
    };
    const resize = () => {
      const r = cv.getBoundingClientRect();
      const first = !W;
      if (Math.abs(r.width - W) < 1 && Math.abs(r.height - H) < 1) return;
      const wide = Math.abs(r.width - W) > 1;
      W = r.width; H = r.height;
      const dpr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2);
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (first || wide) seed();
      if (reduce && ready) still();
    };

    const paint = (x: number, y: number, size: number, alpha: number, isRed: boolean) => {
      if (alpha < 0.03) return;
      g.globalAlpha = alpha;
      g.drawImage(isRed ? redDot : baseDot, x - size, y - size, size * 2, size * 2);
    };

    const stream = (dt: number) => {
      for (const p of dots) {
        p.t += dt * (0.028 + p.a * 0.026);
        if (p.t > 1) { p.t = 0; p.ox = p.oy = 0; }
        const k = p.buyer ? smooth(0.34, 0.74, p.t) : 0;
        const x = p.t * (W + 40) - 20;
        const drift = p.b * H + Math.sin(time * 0.5 + p.a * 20) * 16;
        const line = H * (W < 700 ? 0.94 - 0.2 * Math.pow(p.t, 2.3) : 0.9 - 0.66 * Math.pow(p.t, 2.3)) + (p.a - 0.5) * 16;
        const y = mix(drift, line, k);
        const dx = pointer.x - x, dy = pointer.y - y;
        const near = Math.max(0, 1 - Math.hypot(dx, dy) / 170);
        p.ox += (dx * near * 0.55 - p.ox) * 0.09;
        p.oy += (dy * near * 0.55 - p.oy) * 0.09;
        p.r += ((near > 0.25 ? 1 : 0) - p.r) * 0.08;
        const isRed = k > 0.55 || p.r > 0.5;
        const alpha = p.buyer ? mix(0.34, 0.95, k) : 0.34 * (1 - smooth(0.42, 0.8, p.t));
        const edge = smooth(0, 0.05, p.t);
        paint(x + p.ox, y + p.oy, mix(1.3, 2.5, Math.max(k, p.r)), Math.max(alpha, p.r * 0.9) * edge * (W < 700 ? 0.7 : 1), isRed);
      }
    };

    const target = (s: number, p: Dot): Target => {
      const m = Math.min(W, H);
      if (s === 0) {
        const cols = Math.max(8, Math.round(Math.sqrt((dots.length * W) / H)));
        const rows = Math.ceil(dots.length / cols);
        const gx = W * 0.06 + ((p.i % cols) / (cols - 1)) * W * 0.88;
        const gy = H * 0.04 + (Math.floor(p.i / cols) / Math.max(1, rows - 1)) * H * 0.72;
        if (p.a < 0.13) { p.v = (p.c + time * 0.16) % 1; return [gx, mix(gy, H * 0.99, p.v), 1, 2.8]; }
        return [gx, gy, 0, 1.7];
      }
      if (s === 1) {
        const ring = p.i % 6;
        const ang = p.b * 6.2832 + time * 0.12 * (ring % 2 ? 1 : -1);
        const rad = ring === 0 ? Math.sqrt(p.a) * m * 0.075 : (ring / 5) * m * 0.46 + (p.a - 0.5) * 5;
        return [W / 2 + Math.cos(ang) * rad, H / 2 + Math.sin(ang) * rad, ring === 0 ? 1 : 0, ring === 0 ? 2.8 : 1.7];
      }
      if (s === 2) {
        p.v = (p.c + time * 0.075) % 1;
        const half = mix(0.47, 0.035, smooth(0, 0.68, p.v)) * Math.min(W, H * 1.25);
        return [W / 2 + (p.a - 0.5) * 2 * half, H * (0.03 + p.v * 0.94), p.v > 0.6 ? 1 : 0, p.v > 0.6 ? 2.5 : 1.8];
      }
      const bw = (W * 0.88) / BARS.length;
      const grow = 1 + Math.sin(time * 1.2 + p.bar * 0.5) * 0.015;
      return [W * 0.06 + bw * (p.bar + 0.5) + (p.c - 0.5) * bw * 0.68, H * 0.97 - p.b * BARS[p.bar] * grow * H * 0.92, p.bar === BARS.length - 1 ? 1 : 0, p.bar === BARS.length - 1 ? 2.5 : 1.8];
    };

    const process = (dt: number, snap: boolean) => {
      const s = stepRef.current;
      const ease = snap ? 1 : 1 - Math.pow(0.0016, dt);
      for (const p of dots) {
        const before = p.v;
        const [tx, ty, isRed, size] = target(s, p);
        const wrapped = (s === 2 || (s === 0 && p.a < 0.13)) && before - p.v > 0.5; // fell out of the bottom: restart at the top
        const e = wrapped ? 1 : ease * (0.55 + p.b * 0.45);
        p.x += (tx - p.x) * (snap ? 1 : e);
        p.y += (ty - p.y) * (snap ? 1 : e);
        p.r += (isRed - p.r) * (wrapped || snap ? 1 : 0.12);
        paint(p.x, p.y, size, mix(0.42, 1, p.r), p.r > 0.5);
      }
    };

    const draw = (dt: number, snap = false) => {
      time += dt;
      g.clearRect(0, 0, W, H);
      if (scene === "stream") stream(dt); else process(dt, snap);
    };
    const still = () => { if (W) draw(0, true); };
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (now - last < frame) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      draw(dt);
    };
    const run = () => {
      const on = ready && visible && !document.hidden && !reduce;
      if (on && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); }
      if (!on && raf) { cancelAnimationFrame(raf); raf = 0; }
    };
    redraw.current = () => { if (reduce && ready) still(); };

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); }, { rootMargin: "80px" });
    const ro = new ResizeObserver(resize);
    const onMove = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      pointer.x = e.clientX - r.left; pointer.y = e.clientY - r.top;
    };
    const host = cv.parentElement;
    const onLeave = () => { pointer.x = pointer.y = -9999; };
    const begin = () => { ready = true; resize(); if (reduce) still(); run(); };
    ro.observe(cv);
    io.observe(cv);
    document.addEventListener("visibilitychange", run);
    if (scene === "stream" && matchMedia("(pointer: fine)").matches) {
      host?.addEventListener("pointermove", onMove, { passive: true });
      host?.addEventListener("pointerleave", onLeave);
    }
    // Never compete with first paint or hydration: wait for load, then an idle slot.
    let cancelled = false;
    afterLoadIdle().then(() => { if (!cancelled) begin(); });
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      io.disconnect(); ro.disconnect();
      document.removeEventListener("visibilitychange", run);
      host?.removeEventListener("pointermove", onMove);
      host?.removeEventListener("pointerleave", onLeave);
    };
  }, [scene, tone, density]);

  return <canvas ref={ref} className="signal" aria-hidden="true" />;
}
