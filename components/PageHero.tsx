import type { Hero } from "@/lib/content";
import Signal from "./Signal";
import { BookButton, Breadcrumbs, Check, Mark, Txt, WhatsAppButton } from "./ui";

export default function PageHero({
  hero, crumbs, aside, secondary,
}: {
  hero: Hero;
  crumbs: { name: string; path?: string }[];
  aside?: React.ReactNode;
  secondary?: React.ReactNode;
}) {
  const [first, ...rest] = hero.h1;
  return (
    <section className="band-dark relative isolate overflow-hidden pb-14 pt-32 md:pb-20 md:pt-40">
      <Signal scene="stream" density={0.55} />
      <div className={`wrap relative grid gap-12 ${aside ? "lg:grid-cols-12" : ""}`}>
        <div className={aside ? "lg:col-span-7" : "max-w-4xl"}>
          <Breadcrumbs items={crumbs} />
          {hero.eyebrow && <span className="eyebrow">{hero.eyebrow}</span>}
          <h1 className="mt-4 text-[clamp(2.5rem,5.6vw,5rem)] font-semibold leading-[1.04] tracking-[-0.05em] text-balance">
            {first}
            {rest.length > 0 && <> <Mark>{rest.join(" ")}</Mark></>}
          </h1>
          {hero.intro.map((p, i) => (
            <p key={i} className={i === 0 ? "lede mt-7 max-w-2xl" : "mt-4 max-w-2xl leading-relaxed text-paper/80"}><Txt>{p}</Txt></p>
          ))}
          {hero.bullets.length > 0 && (
            <ul className="mt-7 grid max-w-2xl gap-2.5">
              {hero.bullets.map((b) => <li key={b} className="flex gap-2.5 text-paper/85"><Check className="mt-0.5 shrink-0 text-brand" />{b}</li>)}
            </ul>
          )}
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <BookButton loc="page_hero" />
            <WhatsAppButton loc="page_hero" className="btn-ghost-light" />
            {secondary}
          </div>
        </div>
        {aside && <div className="lg:col-span-5">{aside}</div>}
      </div>
    </section>
  );
}
