"use client";

// Horizontal scroll-snap carousel: swipe on touch, drag + arrow buttons on desktop.
// Every slide stays in the HTML (good for SEO); only the layout changes.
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
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [progress, setProgress] = useState(0);
  const [scrollable, setScrollable] = useState(true);
  const count = Children.count(children);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      setAtStart(el.scrollLeft < 8);
      setAtEnd(el.scrollLeft > max - 8);
      setProgress(max > 0 ? el.scrollLeft / max : 1);
      setScrollable(max > 8);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    // Mouse drag (touch uses native swipe)
    let down = false, startX = 0, startLeft = 0, moved = false;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      down = true; moved = false; startX = e.clientX; startLeft = el.scrollLeft;
      el.style.scrollSnapType = "none";
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      el.scrollLeft = startLeft - dx;
    };
    const onUp = () => {
      if (!down) return;
      down = false;
      el.style.scrollSnapType = "";
    };
    const onClick = (e: MouseEvent) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } };
    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    el.addEventListener("click", onClick, true);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      el.removeEventListener("click", onClick, true);
    };
  }, []);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const first = el.firstElementChild as HTMLElement | null;
    const step = first ? first.offsetWidth + 16 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const btn = `grid h-11 w-11 place-items-center rounded-full transition-all disabled:opacity-30 ${
    dark ? "bg-paper/10 text-paper hover:bg-paper hover:text-ink" : "bg-white text-ink ring-1 ring-line hover:bg-ink hover:text-paper"
  }`;

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <div
        ref={track}
        tabIndex={0}
        className="carousel -mx-[var(--gutter)] flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-[var(--gutter)] px-[var(--gutter)] pb-2 outline-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden cursor-grab active:cursor-grabbing"
      >
        {Children.map(children, (c, i) => (
          <div className={`shrink-0 snap-start ${itemClass}`} aria-roledescription="slide" aria-label={`${i + 1} of ${count}`}>
            {c}
          </div>
        ))}
      </div>
      {count > 1 && scrollable && (
        <div className="mt-6 flex items-center gap-4">
          <div className={`h-1 flex-1 overflow-hidden rounded-full ${dark ? "bg-paper/15" : "bg-ink/10"}`} aria-hidden="true">
            <div className="h-full rounded-full bg-brand transition-[width] duration-300" style={{ width: `${Math.max(12, progress * 100)}%` }} />
          </div>
          <div className="flex gap-2">
            <button type="button" className={btn} onClick={() => go(-1)} disabled={atStart} aria-label="Previous">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M13 8H3M7 4L3 8l4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <button type="button" className={btn} onClick={() => go(1)} disabled={atEnd} aria-label="Next">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
