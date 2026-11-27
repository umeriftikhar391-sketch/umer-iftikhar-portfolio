"use client";

// "Preview the build": opens a player for the SMOKE & STACK capture (72 frames of the real site's 3D unstack).
// Frames load only when the visitor asks. Autoplays (ping-pong) unless reduced motion; scrub with the slider.
import { useEffect, useRef, useState } from "react";

const FRAMES = 72;
const src = (i: number) => `/work/smoke-stack/f${String(i).padStart(3, "0")}.jpg`;

export default function ProjectPreview() {
  const dlg = useRef<HTMLDialogElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const imgs = useRef<(HTMLImageElement | null)[]>(Array(FRAMES).fill(null));
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [frame, setFrame] = useState(0);
  const [ready, setReady] = useState(0);

  const draw = (i: number) => {
    const c = cv.current, ctx = c?.getContext("2d");
    let k = i; while (k > 0 && !imgs.current[k]) k--;
    const im = imgs.current[k];
    if (!c || !ctx || !im) return;
    ctx.drawImage(im, 0, 0, c.width, c.height);
  };

  useEffect(() => {
    if (!open) return;
    let alive = true;
    imgs.current.forEach((im, i) => {
      if (im) return;
      const n = new Image();
      n.onload = () => { if (!alive) return; imgs.current[i] = n; setReady((r) => r + 1); if (i === 0) draw(0); };
      n.src = src(i);
    });
    return () => { alive = false; };
  }, [open]);

  useEffect(() => {
    if (!open || !playing) return;
    let raf = 0, last = 0, f = frame, dir = 1;
    const step = (t: number) => {
      if (t - last > 1000 / 22) {
        last = t; f += dir;
        if (f >= FRAMES - 1 || f <= 0) dir *= -1;
        setFrame(f); draw(f);
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- frame is the start point only
  }, [open, playing]);

  const show = () => {
    setPlaying(!matchMedia("(prefers-reduced-motion: reduce)").matches);
    setOpen(true);
    dlg.current?.showModal();
    document.documentElement.style.overflow = "hidden";
  };
  const close = () => { dlg.current?.close(); };

  return (
    <>
      <button type="button" className="btn btn-primary" onClick={show} data-cta="preview_build" data-loc="mg_project">Preview the build</button>
      <dialog ref={dlg} className="mx-player" aria-label="SMOKE & STACK build preview" onClose={() => { setOpen(false); document.documentElement.style.overflow = ""; }}
        onClick={(e) => { if (e.target === dlg.current) close(); }}>
        <div className="mx-player-inner">
          <div className="mx-player-head">
            <p><strong>SMOKE &amp; STACK</strong> <span>restaurant concept, 3D scroll story</span></p>
            <button type="button" className="mx-player-x" onClick={close} aria-label="Close preview">
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
            </button>
          </div>
          <div className="mx-player-screen">
            <canvas ref={cv} width={1120} height={700} />
            {ready < FRAMES && <span className="mx-player-load">Loading {Math.round((ready / FRAMES) * 100)}%</span>}
          </div>
          <div className="mx-player-controls">
            <button type="button" className="mx-player-btn" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause" : "Play"}>
              {playing
                ? <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><rect x="3" y="2" width="3" height="10" rx="1" fill="currentColor" /><rect x="8" y="2" width="3" height="10" rx="1" fill="currentColor" /></svg>
                : <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3.5 2.2v9.6a.6.6 0 0 0 .9.5l7.6-4.8a.6.6 0 0 0 0-1L4.4 1.7a.6.6 0 0 0-.9.5z" fill="currentColor" /></svg>}
            </button>
            <input type="range" min={0} max={FRAMES - 1} value={frame} aria-label="Scrub through the build"
              onChange={(e) => { const f = Number(e.target.value); setPlaying(false); setFrame(f); draw(f); }} />
          </div>
        </div>
      </dialog>
    </>
  );
}
