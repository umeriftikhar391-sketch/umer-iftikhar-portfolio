"use client";

// Hero reel: cycles one sample industry per motion style so the first screen shows range, not one project.
// Stops cycling offscreen, while the tab is hidden, under reduced motion, or once the visitor picks a pair.
import { useEffect, useRef, useState } from "react";
import Mock from "./Mock";
import { INDUSTRIES, REEL, STYLES } from "@/lib/motion-demos";

const STEP = 4800;

export default function HeroReel() {
  const [i, setI] = useState(0);
  const [held, setHeld] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const [ind, sty] = REEL[i];

  useEffect(() => {
    if (held || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = true, t = 0;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    if (box.current) io.observe(box.current);
    const tick = () => { if (visible && !document.hidden) setI((n) => (n + 1) % REEL.length); };
    t = window.setInterval(tick, STEP);
    return () => { clearInterval(t); io.disconnect(); };
  }, [held]);

  const label = `${INDUSTRIES.find((x) => x.id === ind)?.label} website, ${STYLES.find((s) => s.id === sty)?.name.toLowerCase()}`;
  return (
    <div ref={box} className="mx-reel">
      <div className="mx-reel-stage" onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)}>
        <Mock key={`${ind}-${sty}-${i}`} industry={ind} style={sty} />
      </div>
      <div className="mx-reel-meta">
        <p aria-live="polite">{label}</p>
        <span className="mx-reel-bar" aria-hidden="true"><i key={i} data-held={held} /></span>
      </div>
    </div>
  );
}
