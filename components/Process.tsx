"use client";
import { useEffect, useRef, useState } from "react";
import Signal from "./Signal";
import { Mark } from "./ui";

const STEPS = [
  ["Diagnose", "Audit your ads, site and tracking to find where money leaks.", "Red dots: budget leaking out"],
  ["Plan", "Pick the channels, pages and automations that move your numbers.", "Red dots: the buyers worth paying for"],
  ["Build", "Tracking first, then campaigns and pages, launched together.", "Red dots: clicks turning into customers"],
  ["Scale", "Cut what loses, scale what wins, report in plain numbers.", "Red dots: budget moved to what wins"],
] as const;

// Pinned section: scroll position picks the step. Only the active step re-renders React; progress is a CSS variable.
export default function Process() {
  const root = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const el = root.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rows = el.querySelectorAll<HTMLElement>(".process-step");
    let raf = 0, current = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = Math.min(0.9999, Math.max(0, -r.top / (r.height - window.innerHeight))) * STEPS.length;
      const s = Math.floor(p);
      rows.forEach((row, i) => row.style.setProperty("--fill", String(Math.min(1, Math.max(0, p - i)))));
      if (s !== current) { current = s; setStep(s); }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { window.addEventListener("scroll", onScroll, { passive: true }); onScroll(); }
      else window.removeEventListener("scroll", onScroll);
    });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); window.removeEventListener("scroll", onScroll); };
  }, []);

  const go = (i: number) => {
    const el = root.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setStep(i); return; }
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + ((i + 0.5) / STEPS.length) * (el.offsetHeight - window.innerHeight), behavior: "smooth" });
  };

  return (
    <section ref={root} aria-labelledby="process-title" className="process">
      <div className="process-pin">
        <div className="wrap grid gap-5 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-14 lg:gap-y-10">
          <div className="lg:col-span-5">
            <span className="eyebrow">How it works</span>
            <h2 id="process-title" className="h-sec mt-4">One person owns your <Mark>whole funnel.</Mark></h2>
          </div>
          <div className="lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
            <div className="process-stage"><Signal scene="process" step={step} tone="light" /></div>
            <p className="tag mt-3 flex items-center justify-center gap-2 text-muted" aria-hidden="true"><span className="h-2 w-2 rounded-full bg-brand" />{STEPS[step][2]}</p>
          </div>
          <ol className="lg:col-span-5">
            {STEPS.map(([title, text], i) => (
              <li key={title} className="process-step flex items-start gap-4" data-on={i === step} aria-current={i === step ? "step" : undefined}>
                <span className="process-num tag shrink-0" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3 className="text-2xl font-semibold leading-tight tracking-[-0.035em]">
                    <button type="button" onClick={() => go(i)} className="text-left after:absolute after:inset-0">{title}</button>
                  </h3>
                  <p className="mt-1">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
