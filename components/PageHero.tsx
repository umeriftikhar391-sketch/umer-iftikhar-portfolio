import type { Hero } from "@/lib/content";
import { BookButton, Breadcrumbs, Check, Txt, WhatsAppButton } from "./ui";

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
    <section className="relative overflow-hidden pb-12 pt-28 md:pb-16 md:pt-36">
      <div aria-hidden="true" className="pointer-events-none absolute -right-48 -top-32 h-[560px] w-[560px] rounded-full bg-[radial-gradient(closest-side,rgba(229,57,53,.15),transparent)]" />
      <div className={`wrap relative grid gap-12 ${aside ? "lg:grid-cols-12" : ""}`}>
        <div className={aside ? "lg:col-span-7" : "max-w-4xl"}>
          <Breadcrumbs items={crumbs} />
          {hero.eyebrow && <span className="eyebrow">{hero.eyebrow}</span>}
          <h1 className="mt-4 text-[clamp(2.3rem,5.2vw,4.4rem)] font-bold leading-[0.98] tracking-[-0.045em] text-balance">
            {first}
            {rest.length > 0 && <> <span className="text-brand">{rest.join(" ")}</span></>}
          </h1>
          {hero.intro.map((p, i) => (
            <p key={i} className={i === 0 ? "lede mt-7 max-w-2xl" : "mt-4 max-w-2xl leading-relaxed text-ink-2"}><Txt>{p}</Txt></p>
          ))}
          {hero.bullets.length > 0 && (
            <ul className="mt-7 grid max-w-2xl gap-2.5">
              {hero.bullets.map((b) => <li key={b} className="flex gap-2.5 text-ink-2"><Check className="mt-0.5 shrink-0 text-brand" />{b}</li>)}
            </ul>
          )}
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <BookButton loc="page_hero" />
            <WhatsAppButton loc="page_hero" />
            {secondary}
          </div>
        </div>
        {aside && <div className="lg:col-span-5">{aside}</div>}
      </div>
    </section>
  );
}
