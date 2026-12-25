// Renders migrated page sections (all original copy preserved) in the new design.
import Link from "next/link";
import type { Card, Item, Section } from "@/lib/content";
import { SERVICES, WORK } from "@/lib/site";
import { ArrowUpRight, BookButton, Check, Mark, Txt } from "./ui";
import Carousel from "./Carousel";

export const slugify = (s: string) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function workFor(title: string) {
  const t = title.toLowerCase();
  return WORK.find((w) => t.startsWith(w.name.toLowerCase()) || (w.slug === "gul-khan" && t.startsWith("gul khan truck art")));
}
export function serviceFor(title: string) {
  const t = title.toLowerCase().replace("development", "").trim();
  return SERVICES.find((s) => s.name.toLowerCase() === title.toLowerCase() || s.name.toLowerCase().replace(" development", "") === t);
}

export function H2({ parts, className = "" }: { parts: string[]; className?: string }) {
  if (parts.length === 1) return <h2 className={className}>{parts[0]}</h2>;
  return (
    <h2 className={className}>
      {parts[0]} <Mark>{parts.slice(1).join(" ")}</Mark>
    </h2>
  );
}

function CardView({ c, i, numbered }: { c: Card; i: number; numbered: boolean }) {
  const work = workFor(c.title);
  const svc = !work ? serviceFor(c.title) : undefined;
  const href = work ? `/case-studies/${work.slug}` : svc ? `/services/${svc.slug}` : undefined;
  const inner = (
    <>
      <div className="flex items-start justify-between gap-4">
        {numbered && <span className="grid h-7 w-7 place-items-center rounded-full bg-brand/10 text-xs font-semibold text-brand-ink">{i + 1}</span>}
        {href && <ArrowUpRight className="ml-auto shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />}
      </div>
      <h3 className={`h-card ${numbered || href ? "mt-3" : ""}`}>{c.title}</h3>
      {c.body.map((p, j) => <p key={j} className="mt-2.5 leading-relaxed text-ink-2"><Txt>{p}</Txt></p>)}
      {c.list.length > 0 && (
        <ul className={`mt-4 grid gap-2.5 ${c.list.length > 6 ? "sm:grid-cols-2" : ""}`}>
          {c.list.map((l) => <li key={l} className="flex gap-2.5 text-[0.95rem] text-ink-2"><Check className="mt-0.5 shrink-0 text-brand" />{l}</li>)}
        </ul>
      )}
      {c.links?.map((l) => (
        <p key={l} className="mt-4 text-sm font-semibold text-brand-ink">{l} →</p>
      ))}
    </>
  );
  const cls = "card group block h-full p-5 md:p-6 transition-shadow hover:shadow-[0_20px_50px_-30px_rgba(20,20,20,.35)]";
  return href ? <Link href={href} className={cls}>{inner}</Link> : <div className={cls}>{inner}</div>;
}

function ItemView({ it, name }: { it: Item; name: string }) {
  switch (it.type) {
    case "cards": {
      const single = it.data.length === 1;
      const numbered = it.data.length >= 3 && it.data.every((c) => c.list.length === 0) && it.data.some((c) => c.body.join(" ").length > 90);
      // Long checklists get their own full-width card so they don't stretch the carousel.
      const short = it.data.filter((c) => c.list.length <= 6);
      const long = it.data.filter((c) => c.list.length > 6);
      if (short.length >= 3)
        return (
          <div className="space-y-4">
            <Carousel label={`${name} cards`} itemClass="w-[84%] sm:w-[48%] lg:w-[calc(50%-8px)]">
              {short.map((c, i) => <CardView key={c.title} c={c} i={i} numbered={numbered} />)}
            </Carousel>
            {long.map((c, i) => <CardView key={c.title} c={c} i={i} numbered={false} />)}
          </div>
        );
      return (
        <div data-stagger className={`grid gap-4 ${single ? "" : "sm:grid-cols-2"}`}>
          {it.data.map((c, i) => <CardView key={c.title} c={c} i={i} numbered={numbered} />)}
        </div>
      );
    }
    case "steps":
      return (
        <Carousel label={`${name} steps`} itemClass="w-[78%] sm:w-[44%] lg:w-[calc(33.333%-11px)]">
          {it.data.map((s, i) => (
            <div key={i} className="card h-full p-5">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-sm font-semibold text-paper">{i + 1}</span>
              {s.title && <h3 className="h-card mt-4">{s.title}</h3>}
              <p className={`text-[0.95rem] leading-relaxed text-ink-2 ${s.title ? "mt-1.5" : "mt-4"}`}>{s.body}</p>
            </div>
          ))}
        </Carousel>
      );
    case "list":
      return (
        <ul data-stagger className={`grid gap-3 ${it.data.length > 4 ? "sm:grid-cols-2" : ""}`}>
          {it.data.map((l) => <li key={l} className="flex gap-3 leading-relaxed text-ink-2"><Check className="mt-0.5 shrink-0 text-brand" />{l}</li>)}
        </ul>
      );
    case "defs":
      return (
        <dl className="divide-y divide-line rounded-2xl bg-white/60 ring-1 ring-line">
          {it.data.map((d) => (
            <div key={d.term} className="grid gap-1 p-5 sm:grid-cols-[minmax(10rem,14rem)_1fr] sm:gap-6">
              <dt className="font-semibold">{d.term}</dt>
              <dd className="text-ink-2">
                {d.desc.map((x, j) => <p key={j} className={j ? "mt-1 text-sm text-muted" : "font-mono text-[0.95rem]"}>{x}</p>)}
              </dd>
            </div>
          ))}
        </dl>
      );
    case "faq":
      return <Faq items={it.data.map((x) => ({ q: x.q, a: x.a }))} />;
    case "stats":
      return (
        <div className="grid gap-4 sm:grid-cols-3">
          {it.data.map((s) => (
            <div key={s.label} className="card p-6">
              <p className="text-4xl font-bold tracking-[-0.04em] md:text-5xl">{s.value}</p>
              <p className="mt-2 text-sm text-muted">{s.label}</p>
            </div>
          ))}
        </div>
      );
    case "chips":
      return (
        <div className="flex flex-wrap gap-2">
          {it.data.map((c) => {
            const svc = serviceFor(c);
            return svc ? (
              <Link key={c} href={`/services/${svc.slug}`} className="chip hover:bg-ink hover:text-paper">{c}</Link>
            ) : (
              <span key={c} className="chip">{c}</span>
            );
          })}
        </div>
      );
    case "cta":
      return (
        <div className="flex flex-wrap gap-2">
          {it.data.map((c) => {
            const svc = serviceFor(c);
            return svc ? (
              <Link key={c} href={`/services/${svc.slug}`} className="chip hover:bg-ink hover:text-paper">{c}</Link>
            ) : (
              <BookButton key={c} loc="section_cta" label={c} size="btn-sm" />
            );
          })}
        </div>
      );
    case "gallery":
      return (
        <ul className="grid gap-3 sm:grid-cols-2">
          {it.data.map((cap) => (
            <li key={cap} className="card flex items-center gap-3 p-4 text-[0.95rem] text-ink-2"><Check className="shrink-0 text-brand" />{cap}</li>
          ))}
        </ul>
      );
    case "note":
      return <>{it.data.map((n, j) => <p key={j} className="text-[0.95rem] leading-relaxed text-muted"><Txt>{n}</Txt></p>)}</>;
  }
}

export function Faq({ items }: { items: { q: string; a: string | string[] }[] }) {
  return (
    <div className="faq divide-y divide-line border-y border-line">
      {items.map((x) => (
        <details key={x.q} className="group">
          <summary className="flex items-center justify-between gap-6 py-5 text-left text-lg font-semibold tracking-tight md:text-xl">
            <span>{x.q}</span>
            <span className="plus grid h-9 w-9 shrink-0 place-items-center rounded-full ring-1 ring-line group-open:bg-ink group-open:text-paper" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 14 14"><path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
            </span>
          </summary>
          <div className="pb-6 pr-12 leading-relaxed text-ink-2">
            {(Array.isArray(x.a) ? x.a : [x.a]).map((p, j) => <p key={j} className={j ? "mt-3" : ""}><Txt>{p}</Txt></p>)}
          </div>
        </details>
      ))}
    </div>
  );
}

export default function Sections({ sections }: { sections: Section[] }) {
  return (
    <>
      {sections.map((s, idx) => (
        <section key={idx} id={slugify(s.h2.join(" "))} className={`scroll-mt-28 py-12 md:py-16 ${idx % 2 ? "bg-paper-2/60" : ""}`}>
          <div className="wrap">
            <header className="max-w-3xl" data-reveal>
              {s.eyebrow && <span className="eyebrow">{s.eyebrow}</span>}
              <H2 parts={s.h2} className="mt-4 text-[clamp(1.9rem,3.8vw,3.2rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-balance" />
              {s.intro.length > 0 && (
                <div className="prose-body mt-4 text-[1.02rem]">
                  {s.intro.map((p, j) => <p key={j}><Txt>{p}</Txt></p>)}
                </div>
              )}
            </header>
            <div className="mt-8 space-y-6">
              {s.items.map((it, j) => <ItemView key={j} it={it} name={s.h2.join(" ")} />)}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
