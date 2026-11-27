"use client";

// A live mock website: one layout, any sample industry, any motion style (all CSS, see .mk-* in globals.css).
// Sized with container-query units so the same markup works as a hero, a configurator stage or a 340px preview.
// Pauses offscreen; parallax follows the pointer; reduced motion shows the finished, still frame.
import { useEffect, useRef } from "react";
import Image from "next/image";
import { INDUSTRIES, type Industry } from "@/lib/motion-demos";

function Visual({ ind }: { ind: Industry }) {
  const z = (n: number) => ({ "--z": n }) as React.CSSProperties;
  return (
    <>
      <span className="mk-l mk-photo" style={z(1)}>
        <Image src={ind.photo.src} alt="" fill sizes="(min-width: 1024px) 30vw, 50vw" style={{ objectPosition: ind.photo.pos }} />
      </span>
      <span className="mk-l mk-float" style={z(6)}>
        <small>{ind.card[0]}</small>
        <b>{ind.card[1]}</b>
        {ind.visual === "chart" && <span className="mk-bars">{[38, 52, 46, 64, 58, 78, 92].map((h, k) => <i key={k} style={{ "--h": h } as React.CSSProperties} />)}</span>}
        {ind.visual === "rings" && <span className="mk-ring" />}
      </span>
    </>
  );
}

export default function Mock({ industry, style, label = true }: { industry: string; style: string; label?: boolean }) {
  const ind = INDUSTRIES.find((i) => i.id === industry) ?? INDUSTRIES[0];
  const ref = useRef<HTMLDivElement>(null);
  const accent = new Set(ind.accent.split(" "));
  const words = ind.head.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { el.dataset.on = String(e.isIntersecting); }, { rootMargin: "60px" });
    io.observe(el);
    if (style !== "parallax" || !matchMedia("(hover: hover) and (pointer: fine)").matches) return () => io.disconnect();
    let raf = 0, x = 0, y = 0;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      x = ((e.clientX - r.left) / r.width - 0.5) * 2; y = ((e.clientY - r.top) / r.height - 0.5) * 2;
      el.dataset.hover = "true";
      if (!raf) raf = requestAnimationFrame(() => { raf = 0; el.style.setProperty("--px", x.toFixed(3)); el.style.setProperty("--py", y.toFixed(3)); });
    };
    const leave = () => { el.dataset.hover = "false"; el.style.removeProperty("--px"); el.style.removeProperty("--py"); };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => { io.disconnect(); cancelAnimationFrame(raf); el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); };
  }, [style]);

  const vars = { "--bg": ind.bg, "--fg": ind.fg, "--ac": ind.ac } as React.CSSProperties;
  return (
    <div ref={ref} className="mk" data-style={style} data-visual={ind.visual} style={vars} role="img" aria-label={`Sample ${ind.label.toLowerCase()} website (${ind.name}) animated with ${style === "3d" ? "3D" : style} motion`}>
      <div className="mk-track" aria-hidden="true">
        <div className="mk-page mk-a">
          <div className="mk-nav">
            <b>{ind.name}</b>
            <span className="mk-links"><i /><i /><i /></span>
            <span className="mk-heart" />
          </div>
          <div className="mk-body">
            <div className="mk-copy">
              <p className="mk-h">{words.map((w, k) => <span key={k} className={accent.has(w) ? "mk-acw" : undefined} style={{ "--k": k } as React.CSSProperties}>{w}</span>)}</p>
              <p className="mk-sub">{ind.sub}</p>
              <span className="mk-cta">
                <span className="mk-cta-a">{ind.cta}</span>
                <span className="mk-cta-b">{ind.done} ✓</span>
                <i className="mk-ripple" />
                <svg className="mk-cursor" viewBox="0 0 18 20"><path d="M2 1.5v15l4.2-3.7 2.6 5.8 2.6-1.2-2.6-5.7h5.7z" fill="#111" stroke="#fff" strokeWidth="1.3" strokeLinejoin="round" /></svg>
              </span>
            </div>
            <div className="mk-vis"><Visual ind={ind} /></div>
            <div className="mk-strip"><span>{[...Array(10)].map((_, k) => <i key={k} style={{ backgroundImage: `url(${ind.photo.src})`, backgroundPosition: `${(k % 5) * 25}% ${40 + (k % 3) * 15}%` }} />)}</span></div>
          </div>
        </div>
        <div className="mk-page mk-b">
          <Image src={ind.photo.src} alt="" fill sizes="(min-width: 1024px) 60vw, 100vw" className="mk-b-photo" style={{ objectPosition: ind.photo.pos }} />
          <p className="mk-big">{ind.page2}</p>
          <span className="mk-b-line">{ind.card[1]}</span>
        </div>
        <div className="mk-page mk-c">
          <p className="mk-big mk-big--sm">{ind.page3}</p>
          <span className="mk-cta mk-cta--solid"><span className="mk-cta-a">{ind.cta}</span></span>
        </div>
      </div>
      <i className="mk-curtain" aria-hidden="true" />
      <div className="mk-loader" aria-hidden="true"><span className="mk-count" /><b>{ind.name}</b></div>
      <span className="mk-rail" aria-hidden="true"><i /></span>
      {label && <span className="mk-tag">Sample brand, live code</span>}
    </div>
  );
}
