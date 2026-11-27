"use client";

// Hero + signature for /services/motion-graphics.
// The "screen" starts in the hero's right column showing the real SMOKE & STACK build, then, as you scroll,
// grows to full-bleed (FLIP via transform only) while a 72-frame capture of the site's 3D unstack is scrubbed
// onto a canvas. Four captions step through. Frames are drawn only when the index changes.
//
// Without JS, or with reduced motion, the section stays a normal hero: poster in the slot, captions as a list.
import { useEffect, useRef } from "react";

const FRAMES = 72;
const src = (i: number) => `/work/smoke-stack/f${String(i).padStart(3, "0")}.jpg`;
const CAPTIONS = [
  "This is SMOKE & STACK, a concept site I built.",
  "Scroll, and the burger comes apart in 3D.",
  "Nine layers, each with its own moment.",
  "The product becomes the story. That is the job.",
];
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

export default function MotionStage() {
  const section = useRef<HTMLElement>(null);
  const slot = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const sec = section.current, sl = slot.current, st = stage.current, cv = canvas.current, cp = copy.current;
    if (!sec || !sl || !st || !cv || !cp) return;

    // Frames are only fetched when we will actually scrub.
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const imgs: (HTMLImageElement | null)[] = Array(FRAMES).fill(null);
    let loaded = 0;
    const report = () => window.dispatchEvent(new CustomEvent("mx-frames", { detail: loaded / 24 }));
    const load = (i: number) => new Promise<void>((res) => {
      if (imgs[i]) return res();
      const im = new Image();
      im.decoding = "async";
      im.onload = () => { imgs[i] = im; loaded++; report(); res(); if (i === lastDrawn || lastDrawn < 0) draw(true); };
      im.onerror = () => res();
      im.src = src(i);
    });
    // First 24 frames now (in a spread order so early scrubbing already has coverage), the rest when idle.
    const order = [...Array(FRAMES).keys()].sort((a, b) => (a % 3) - (b % 3) || a - b);
    let cancelled = false;
    (async () => {
      for (const i of order.slice(0, 24)) { if (cancelled) return; await load(i); }
      const rest = () => order.slice(24).forEach((i) => load(i));
      const ric = (window as unknown as { requestIdleCallback?: (f: () => void) => number }).requestIdleCallback;
      if (ric) ric(rest); else setTimeout(rest, 200);
    })();

    sec.classList.add("is-live");
    const ctx = cv.getContext("2d", { alpha: false });
    let final = { x: 0, y: 0, w: 0, h: 0 };
    let from = { x: 0, y: 0, s: 1 };
    let progress = 0, lastDrawn = -1, lastP = -1, raf = 0;

    const layout = () => {
      const vw = window.innerWidth, vh = window.innerHeight;
      const m = vw < 640 ? 12 : 16;
      if (vw >= 1024) final = { x: m, y: m, w: vw - m * 2, h: vh - m * 2 };
      else { const w = vw - m * 2, h = Math.min(w / 1.6, vh * 0.62); final = { x: m, y: (vh - h) / 2, w, h }; }
      Object.assign(st.style, { left: `${final.x}px`, top: `${final.y}px`, width: `${final.w}px`, height: `${final.h}px` });
      const r = sl.getBoundingClientRect();
      const host = st.offsetParent?.getBoundingClientRect() ?? { left: 0, top: 0 };
      const s = r.width / final.w;
      from = { x: r.left - host.left - final.x, y: r.top - host.top - final.y + (r.height - final.h * s) / 2, s };
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      cv.width = Math.round(final.w * dpr); cv.height = Math.round(final.h * dpr);
      lastDrawn = -1; lastP = -1;
      render();
    };

    const draw = (force = false) => {
      if (!ctx) return;
      const f = clamp((progress - 0.18) / 0.72);
      const i = Math.round(f * (FRAMES - 1));
      if (!force && i === lastDrawn) return;
      let k = i; while (k >= 0 && !imgs[k]) k--;
      if (k < 0) { k = i; while (k < FRAMES && !imgs[k]) k++; }
      const im = imgs[k];
      if (!im) return;
      lastDrawn = i;
      // cover-fit
      const cw = cv.width, ch = cv.height, ir = im.width / im.height, cr = cw / ch;
      const dw = cr > ir ? cw : ch * ir, dh = cr > ir ? cw / ir : ch;
      ctx.drawImage(im, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
    };

    const render = () => {
      raf = 0;
      const r = sec.getBoundingClientRect();
      const total = sec.offsetHeight - window.innerHeight;
      progress = clamp(-r.top / Math.max(1, total));
      if (Math.abs(progress - lastP) < 0.0004) return;
      lastP = progress;
      // 1) the screen grows from the hero slot to full-bleed
      const g = ease(clamp(progress / 0.16));
      const s = from.s + (1 - from.s) * g;
      st.style.transform = `translate3d(${from.x * (1 - g)}px, ${from.y * (1 - g)}px, 0) scale(${s})`;
      st.style.borderRadius = `${(1 - g) * 10 + 18}px`;
      // 2) hero copy steps back
      const c = clamp(progress / 0.1);
      cp.style.opacity = String(1 - c);
      cp.style.transform = `translate3d(0, ${-40 * c}px, 0)`;
      cp.style.visibility = c >= 1 ? "hidden" : "visible";
      // 3) poster -> frames, then scrub
      st.dataset.phase = progress > 0.17 ? "frames" : "poster";
      draw();
      // 4) captions
      const beat = progress < 0.18 ? -1 : Math.min(CAPTIONS.length - 1, Math.floor((progress - 0.18) / (0.82 / CAPTIONS.length)));
      if (st.dataset.beat !== String(beat)) st.dataset.beat = String(beat);
      if (bar.current) bar.current.style.transform = `scaleX(${clamp((progress - 0.16) / 0.84)})`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(render); };

    // Only listen while the section is near the viewport.
    let active = false;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !active) { active = true; window.addEventListener("scroll", onScroll, { passive: true }); onScroll(); }
      else if (!e.isIntersecting && active) { active = false; window.removeEventListener("scroll", onScroll); }
    });
    io.observe(sec);
    const ro = new ResizeObserver(() => layout());
    ro.observe(document.documentElement);
    layout();

    // "See the Motion": glide into the scrub.
    const onPlay = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest("[data-play-stage]")) return;
      e.preventDefault();
      const y = sec.offsetTop + (sec.offsetHeight - window.innerHeight) * 0.3;
      window.scrollTo({ top: y, behavior: "smooth" });
    };
    document.addEventListener("click", onPlay);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      io.disconnect(); ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onPlay);
      sec.classList.remove("is-live");
    };
  }, []);

  return (
    <section ref={section} className="mx-hero" aria-labelledby="mx-title" data-cursor="Scroll">
      <div className="mx-sticky">
        <div className="wrap mx-hero-grid">
          <div ref={copy} className="mx-copy">
            <h1 id="mx-title" className="mx-h1">
              Make your website <span className="mx-kinetic" data-kinetic>{"move.".split("").map((ch, i) => <span key={i}>{ch}</span>)}</span>
            </h1>
            <p className="mx-lede mt-6 max-w-[30ch]">Motion graphics services and scroll-built websites people remember.</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#quote" className="btn btn-primary" data-cta="get_quote" data-loc="mg_hero" data-cursor="Go">Get a Quote</a>
              <a href="#mx-stage" className="btn btn-ghost-light" data-play-stage data-cta="see_motion" data-loc="mg_hero">See the Motion</a>
            </div>
          </div>
          <div ref={slot} className="mx-slot">
            <div ref={stage} id="mx-stage" className="mx-stage" data-phase="poster" data-beat="-1">
              {/* eslint-disable-next-line @next/next/no-img-element -- LCP poster; also the no-JS / reduced-motion view */}
              <img className="mx-poster" src="/work/smoke-stack/poster.jpg" width={1120} height={700} alt="SMOKE & STACK, a 3D burger website built by Umer Iftikhar" fetchPriority="high" />
              <canvas ref={canvas} className="mx-canvas" aria-hidden="true" />
              <ol className="mx-caps">
                {CAPTIONS.map((c, i) => <li key={c} data-i={i}><span className="mx-cap-n">{String(i + 1).padStart(2, "0")}</span>{c}</li>)}
              </ol>
              <span className="mx-stage-bar" aria-hidden="true"><span ref={bar} /></span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
