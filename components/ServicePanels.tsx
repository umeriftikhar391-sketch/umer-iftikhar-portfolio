"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { SERVICES } from "@/lib/site";
import Vignette from "./Vignette";
import { Check, Roundel } from "./ui";

// Sideways accordion on desktop, normal accordion on phones. Every panel's copy and link is in the server HTML.
export default function ServicePanels() {
  const [open, setOpen] = useState(0);
  return (
    <div className="panels">
      <div className="panels-row">
        {SERVICES.map((s, i) => {
          const on = i === open;
          const tone = i % 4;
          return (
            <div key={s.slug} className="panel" data-open={on} data-tone={tone}>
              <h3>
                <button type="button" className="panel-tab" aria-expanded={on} aria-controls={`svc-${s.slug}`} onClick={() => setOpen(i)}>
                  <span className="tag" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <span className="name">{s.name}</span>
                  <span className="panel-plus" aria-hidden="true">
                    <svg width="12" height="12" viewBox="0 0 14 14"><path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
                  </span>
                </button>
              </h3>
              <div className="panel-body" id={`svc-${s.slug}`}>
                <div>
                  <div className="panel-inner">
                    <Vignette kind={s.vignette} />
                    <div className="flex flex-col lg:py-4">
                      <p className="hidden font-display text-5xl font-semibold leading-none tracking-[-0.045em] lg:block" aria-hidden="true">{s.name}</p>
                      <p className="max-w-[36ch] text-lg leading-snug lg:mt-5">{s.short}</p>
                      <ul className="mt-5 space-y-2.5">
                        {s.tags.map((t) => <li key={t} className="flex items-center gap-2.5"><Check className="shrink-0" />{t}</li>)}
                      </ul>
                      <div className="mt-7 flex items-center justify-between gap-4 lg:mt-auto">
                        <Link href={`/services/${s.slug}`} className={`btn ${tone === 1 ? "btn-primary" : "btn-ink"}`}>
                          <span>Explore <span className="sr-only">{s.name}</span></span><Roundel />
                        </Link>
                        {s.logos && (
                          <span className="flex gap-2">
                            {s.logos.map((l) => (
                              <span key={l} className="grid h-10 w-10 place-items-center rounded-full bg-white ring-1 ring-line">
                                <Image src={`/logos/platforms/${l}`} alt="" width={20} height={20} className="h-5 w-5 object-contain" />
                              </span>
                            ))}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
