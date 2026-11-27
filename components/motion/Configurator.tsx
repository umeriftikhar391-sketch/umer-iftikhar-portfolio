"use client";

// "Build your preview": the visitor picks an industry and a motion style; the live mock rebuilds instantly.
// "Get a quote for this" carries the pick into the quote form (QuoteForm listens for "mx-choice").
import { useState } from "react";
import Mock from "./Mock";
import { INDUSTRIES, STYLES } from "@/lib/motion-demos";

export default function Configurator() {
  const [ind, setInd] = useState("fashion");
  const [sty, setSty] = useState("transition");
  const [run, setRun] = useState(0);

  const pick = () => {
    const detail = { industry: INDUSTRIES.find((i) => i.id === ind)!.label, style: STYLES.find((s) => s.id === sty)!.name };
    window.dispatchEvent(new CustomEvent("mx-choice", { detail }));
    document.getElementById("quote")?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  return (
    <div className="mx-config">
      <div className="mx-config-controls">
        <fieldset>
          <legend>Industry</legend>
          <div className="mx-chips">
            {INDUSTRIES.map((i) => (
              <button key={i.id} type="button" aria-pressed={ind === i.id} onClick={() => { setInd(i.id); setRun((r) => r + 1); }} className="mx-chip">
                <span className="mx-swatch" style={{ background: i.ac }} aria-hidden="true" />{i.label}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>Motion style</legend>
          <div className="mx-chips">
            {STYLES.map((s) => (
              <button key={s.id} type="button" aria-pressed={sty === s.id} onClick={() => { setSty(s.id); setRun((r) => r + 1); }} className="mx-chip">{s.name}</button>
            ))}
          </div>
        </fieldset>
        <div className="mx-config-cta">
          <button type="button" className="btn btn-primary" onClick={pick} data-cta="quote_for_combo" data-loc="mg_config">Get a quote for this</button>
          <button type="button" className="btn btn-ghost-light btn-sm" onClick={() => setRun((r) => r + 1)}>Replay</button>
        </div>
      </div>
      <div className="mx-config-stage" data-cursor={sty === "parallax" ? "Move" : undefined}>
        <Mock key={`${ind}-${sty}-${run}`} industry={ind} style={sty} />
      </div>
    </div>
  );
}
