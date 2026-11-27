"use client";

// Before/after motion demo for /services/motion-graphics.
// One fictional product hero ("Ledgerly"), rendered twice from the same markup:
//  - Static: the layout as most sites ship it (draft state, nothing moves).
//  - Animated: the same layout acts out the feature (send invoice -> sent -> paid) on a 7s CSS loop.
// Pure CSS keyframes on transform/opacity; pauses offscreen, on request, and by default under reduced motion.
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const RM = "(prefers-reduced-motion: reduce)";
const subscribeRM = (cb: () => void) => { const m = matchMedia(RM); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb); };

type Mode = "static" | "animated";

export default function MotionDemo() {
  const [mode, setMode] = useState<Mode>("animated");
  const reduce = useSyncExternalStore(subscribeRM, () => matchMedia(RM).matches, () => false);
  const [pausedChoice, setPaused] = useState<boolean | null>(null); // null = default (paused only under reduced motion)
  const paused = pausedChoice ?? reduce;
  const [userPlay, setUserPlay] = useState(false); // reduced-motion visitors who press Play opt in explicitly
  const [run, setRun] = useState(0);
  const [visible, setVisible] = useState(true);
  const root = useRef<HTMLDivElement>(null);

  // Pause while offscreen (saves battery and main-thread time).
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "80px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // "See the Motion" buttons anywhere on the page switch to the animated version and replay it.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest("[data-play-demo]")) return;
      setMode("animated"); setPaused(false); setUserPlay(true); setRun((r) => r + 1);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const play = () => { setPaused(false); setUserPlay(true); };
  const replay = () => { setMode("animated"); setPaused(false); setUserPlay(true); setRun((r) => r + 1); };

  const seg = (m: Mode, label: string) => (
    <button
      type="button"
      aria-pressed={mode === m}
      onClick={() => { setMode(m); if (m === "animated") replay(); }}
      className="rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors aria-pressed:bg-ink aria-pressed:text-paper text-ink-2 hover:text-ink"
    >
      {label}
    </button>
  );
  const ctrl = "grid h-10 w-10 place-items-center rounded-full bg-white text-ink ring-1 ring-line transition-colors hover:bg-ink hover:text-paper active:scale-95 disabled:opacity-35 disabled:hover:bg-white disabled:hover:text-ink";

  return (
    <div ref={root} className="mg-demo">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="flex rounded-full bg-white p-1 ring-1 ring-line" role="group" aria-label="Demo version">
          {seg("static", "Before")}
          {seg("animated", "After")}
        </div>
        <div className="flex gap-2">
          <button type="button" className={ctrl} onClick={paused ? play : () => setPaused(true)} disabled={mode === "static"} aria-label={paused ? "Play animation" : "Pause animation"}>
            {paused ? (
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3.5 2.2v9.6a.6.6 0 0 0 .9.5l7.6-4.8a.6.6 0 0 0 0-1L4.4 1.7a.6.6 0 0 0-.9.5z" fill="currentColor" /></svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><rect x="3" y="2" width="3" height="10" rx="1" fill="currentColor" /><rect x="8" y="2" width="3" height="10" rx="1" fill="currentColor" /></svg>
            )}
          </button>
          <button type="button" className={ctrl} onClick={replay} aria-label="Replay animation">
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2.5 8a5.5 5.5 0 1 0 1.7-4M2.5 2.5v3h3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
      </div>

      <div
        key={run}
        className="mg-scene"
        data-mode={mode}
        data-paused={paused || !visible}
        data-userplay={userPlay}
        role="img"
        aria-label={mode === "static"
          ? "Static product hero: an invoice list with one invoice still in draft."
          : "Animated product hero: a cursor sends the draft invoice, it changes to sent, then paid, and the monthly total rises."}
      >
        <div className="mg-frame" aria-hidden="true">
          <div className="flex items-center gap-1.5 border-b border-line px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-brand/70" /><span className="h-2.5 w-2.5 rounded-full bg-ink/15" /><span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
            <span className="ml-3 rounded-full bg-paper-2 px-3 py-0.5 font-mono text-[0.68rem] text-muted">ledgerly.app</span>
            <span className="ml-auto rounded-full bg-[#fff4d6] px-2 py-0.5 text-[0.65rem] font-semibold text-[#8a5a00]">Concept demo</span>
          </div>
          <div className="grid gap-5 p-4 sm:grid-cols-[0.9fr_1.1fr] sm:items-center sm:p-6">
            <div className="hidden sm:block">
              <p className="text-xs font-bold tracking-tight">Ledgerly<span className="text-brand">.</span></p>
              <p className="mt-3 text-2xl font-bold leading-[1.05] tracking-[-0.03em]">Get paid in two clicks.</p>
              <p className="mt-2 text-sm text-ink-2">Send an invoice and watch it get paid.</p>
              <span className="mt-4 inline-flex h-9 items-center rounded-full bg-ink px-4 text-xs font-semibold text-paper">Start free</span>
            </div>
            <div className="relative rounded-2xl bg-white p-3.5 ring-1 ring-line">
              <p className="px-1 text-xs font-semibold text-muted">Invoices</p>
              <ul className="mt-2 space-y-1.5 text-[0.8rem]">
                <li className="mg-row relative flex items-center gap-2 rounded-xl px-2 py-2">
                  <span className="flex-1 font-semibold">Northwind Co.</span>
                  <span className="font-mono tabular-nums">$2,400</span>
                  <span className="relative grid w-14 place-items-center">
                    <span className="mg-pill mg-draft bg-ink/8 text-ink-2">Draft</span>
                    <span className="mg-pill mg-sent absolute bg-[#e3ecfb] text-[#1d4ed8]">Sent</span>
                    <span className="mg-pill mg-paid absolute bg-[#dff3e6] text-[#0f6b3a]">Paid</span>
                  </span>
                  <span className="relative">
                    <span className="mg-send inline-flex h-7 items-center rounded-full bg-brand px-3 text-[0.72rem] font-semibold text-white">Send</span>
                    <svg className="mg-cursor absolute left-5 top-4" width="18" height="20" viewBox="0 0 18 20"><path d="M2 1.5v15l4.2-3.7 2.6 5.8 2.6-1.2-2.6-5.7h5.7z" fill="#141414" stroke="#fff" strokeWidth="1.3" strokeLinejoin="round" /></svg>
                  </span>
                </li>
                <li className="flex items-center gap-2 rounded-xl px-2 py-2">
                  <span className="flex-1 font-semibold">Brightside</span>
                  <span className="font-mono tabular-nums">$860</span>
                  <span className="grid w-14 place-items-center"><span className="mg-pill bg-[#dff3e6] text-[#0f6b3a]">Paid</span></span>
                  <span className="inline-flex h-7 w-[3.35rem]" />
                </li>
              </ul>
              <div className="mt-3 rounded-xl bg-paper-2/70 p-3">
                <div className="flex items-baseline justify-between text-xs text-muted">
                  <span>Received this month</span>
                  <span className="relative font-mono text-sm font-semibold tabular-nums text-ink">
                    <span className="mg-old">$860</span>
                    <span className="mg-new absolute right-0 top-0">$3,260</span>
                  </span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-ink/10">
                  <div className="mg-fill h-full origin-left rounded-full bg-ok" />
                </div>
              </div>
              <div className="mg-toast absolute -bottom-3 right-3 flex items-center gap-2 rounded-full bg-ink px-3 py-1.5 text-[0.72rem] font-semibold text-paper shadow-lg">
                <span className="h-1.5 w-1.5 rounded-full bg-ok" />Invoice paid · $2,400
              </div>
            </div>
          </div>
        </div>
        <div className="mt-3 h-1 overflow-hidden rounded-full bg-ink/10" aria-hidden="true">
          <div className="mg-timeline h-full origin-left rounded-full bg-brand" />
        </div>
      </div>
      <p className="mt-3 text-sm text-muted">{mode === "static" ? "Before: a static hero tells visitors what the product does." : "After: the same layout shows it working in 7 seconds."}</p>
    </div>
  );
}
