"use client";

// Horizontal scroll-snap carousel: swipe on touch, drag + arrow buttons + arrow keys on desktop.
// (No edge-fade masks on purpose: a mask on a scrolling element forces a re-composite every frame.)
// Every slide stays in the HTML (good for SEO); only the layout changes.
// Perf: scrolling never re-renders React. Progress is written straight to the DOM once per frame,
// and state only changes when a button's enabled/disabled status actually flips.
import { Children, useEffect, useRef, useState } from "react";

export default function Carousel({
  children,
  label,
  itemClass = "w-[82%] sm:w-[46%] lg:w-[31.5%]",
  dark = false,
}: {
  children: React.ReactNode;
  label: string;
  itemClass?: string;
  dark?: boolean;
}) {
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false, scrollable: true });
  const count = Children.count(children);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let raf = 0;
    let last = { start: true, end: false, scrollable: true };
    const update = () => {
      raf = 0;
      const max = el.scrollWidth - el.clientWidth;
      const next = { start: el.scrollLeft < 8, end: el.scrollLeft > max - 8, scrollable: max > 8 };
      const p = max > 0 ? el.scrollLeft / max : 1;
      if (bar.current) bar.current.style.transform = `scaleX(${Math.max(0.12, p)})`;
      el.dataset.start = String(next.start);
      el.dataset.end = String(next.end);
      if (next.start !== last.start || next.end !== last.end || next.scrollable !== last.scrollable) {
        last = next;
        setEdges(next);
      }
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    el.addEventListener("scroll", schedule, { passive: true });
    const ro = new ResizeObserver(schedule);
    ro.observe(el);

    // Mouse drag (touch uses native swipe). Move listeners only exist while dragging.
    let startX = 0, startLeft = 0, moved = false, pending = 0, dx = 0;
    const onMove = (e: PointerEvent) => {
      dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      if (!pending) pending = requestAnimationFrame(() => { pending = 0; el.scrollLeft = startLeft - dx; });
    };
    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      el.style.scrollSnapType = "";
      el.style.scrollBehavior = "";
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      moved = false; dx = 0; startX = e.clientX; startLeft = el.scrollLeft;
      el.style.scrollSnapType = "none";
      el.style.scrollBehavior = "auto";
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerup", onUp);
    };
    const onClick = (e: MouseEvent) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } };
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("click", onClick, true);
    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(pending);
      ro.disconnect();
      onUp();
      el.removeEventListener("scroll", schedule);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("click", onClick, true);
    };
  }, []);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const first = el.firstElementChild as HTMLElement | null;
    const step = first ? first.offsetWidth + 16 : el.clientWidth * 0.8;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * step, behavior: reduce ? "auto" : "smooth" });
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
  };

  const btn = `grid h-11 w-11 place-items-center rounded-full transition-colors duration-200 active:scale-95 disabled:opacity-30 disabled:active:scale-100 ${
    dark ? "bg-paper/10 text-paper hover:bg-paper hover:text-ink" : "bg-white text-ink ring-1 ring-line hover:bg-ink hover:text-paper"
  }`;

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <div>
        <div
          ref={track}
          tabIndex={0}
          onKeyDown={onKey}
          data-start="true"
          data-end="false"
          className="carousel -mx-[var(--gutter)] flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain scroll-px-[var(--gutter)] px-[var(--gutter)] pb-2 pt-1 outline-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden cursor-grab active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-brand"
        >
          {Children.map(children, (c, i) => (
            <div className={`shrink-0 snap-start ${itemClass}`} aria-roledescription="slide" aria-label={`${i + 1} of ${count}`}>
              {c}
            </div>
          ))}
        </div>
      </div>
      {count > 1 && edges.scrollable && (
        /* progress bar animates with transform only (compositor), never width */
        <div className="mt-6 flex items-center gap-4">
          <div className={`h-1 flex-1 overflow-hidden rounded-full ${dark ? "bg-paper/15" : "bg-ink/10"}`} aria-hidden="true">
            <div ref={bar} className="carousel-bar h-full w-full origin-left rounded-full bg-brand" style={{ transform: "scaleX(0.12)" }} />
          </div>
          <div className="flex gap-2">
            <button type="button" className={btn} onClick={() => go(-1)} disabled={edges.start} aria-label={`Previous ${label.toLowerCase()}`}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M13 8H3M7 4L3 8l4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <button type="button" className={btn} onClick={() => go(1)} disabled={edges.end} aria-label={`Next ${label.toLowerCase()}`}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
