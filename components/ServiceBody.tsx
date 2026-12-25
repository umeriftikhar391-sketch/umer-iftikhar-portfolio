// Service page layouts. Each migrated section keeps its copy, heading and anchor; its layout follows its job
// (problem, what's included, process, measurement, tools, who it's for, proof, FAQ, related services).
import Image from "next/image";
import Link from "next/link";
import type { Card, Hero, Section, Step } from "@/lib/content";
import type { Service } from "@/lib/site";
import Signal from "./Signal";
import Vignette from "./Vignette";
import { Faq, serviceFor, slugify, workFor } from "./Sections";
import { ArrowUpRight, BookButton, Breadcrumbs, Check, Cross, Txt, WhatsAppButton } from "./ui";

const LOGOS: [RegExp, string][] = [
  [/^meta |^conversions api|^events manager/i, "meta.svg"],
  [/^ga4|^google analytics/i, "google-analytics.svg"],
  [/tag manager/i, "si-googletagmanager.svg"],
  [/search console/i, "si-googlesearchconsole.svg"],
  [/^google (search ads|ads)|^performance max|^display/i, "si-googleads.svg"],
  [/^shopify/i, "shopify.svg"],
  [/^wordpress/i, "wordpress.svg"],
  [/^next\.js/i, "nextjs_icon_dark.svg"],
  [/^n8n/i, "n8n.svg"],
  [/^make/i, "si-make.svg"],
  [/^openai/i, "openai.svg"],
];

const Body = ({ c, className = "" }: { c: Card; className?: string }) => (
  <>{c.body.map((p) => <p key={p} className={`leading-relaxed text-ink-2 ${className}`}><Txt>{p}</Txt></p>)}</>
);

export function ServiceHero({ hero, svc }: { hero: Hero; svc: Service }) {
  const [lead, detail, label] = hero.intro;
  return (
    <section className="band-dark relative isolate overflow-hidden pb-10 pt-28 md:pb-12 md:pt-32">
      <Signal scene="stream" density={0.55} />
      <div className="wrap relative">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="lg:col-span-7">
            <Breadcrumbs items={[{ name: "Services", path: "/services" }, { name: svc.name }]} />
            {hero.eyebrow && <span className="eyebrow">{hero.eyebrow}</span>}
            <h1 className="mt-4 text-[clamp(2.4rem,1.6rem+3vw,4.2rem)] font-semibold leading-[1.04] tracking-[-0.05em] text-balance">{hero.h1.join(" ")}</h1>
            <p className="lede mt-6 max-w-2xl"><Txt>{lead}</Txt></p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <BookButton loc="page_hero" />
              <WhatsAppButton loc="page_hero" className="btn-ghost-light" />
            </div>
          </div>
          <div className="card svc-hero-card p-3 lg:col-span-5">
            <Vignette kind={svc.vignette} />
            <div className="p-4 sm:p-5">
              <div className="flex min-h-10 items-center justify-between gap-4">
                <p className="h-card">{label}</p>
                {svc.logos && (
                  <span className="flex gap-2">
                    {svc.logos.map((l) => <Logo key={l} src={l} />)}
                  </span>
                )}
              </div>
              <ul className="mt-4 divide-y divide-line border-t border-line">
                {hero.bullets.map((b) => <li key={b} className="flex gap-3 py-3 text-ink-2 last:pb-0"><Check className="mt-0.5 shrink-0 text-brand" />{b}</li>)}
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-5 border-t border-paper/16 pt-6 md:flex-row md:items-center md:justify-between md:gap-12">
          <p className="max-w-3xl leading-relaxed text-paper/80"><Txt>{detail}</Txt></p>
          <Link href="/case-studies" className="inline-flex min-h-11 shrink-0 items-center gap-2 font-semibold underline-offset-4 hover:underline">See case studies <ArrowUpRight /></Link>
        </div>
      </div>
    </section>
  );
}

function Logo({ src }: { src: string }) {
  return (
    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white ring-1 ring-line" aria-hidden="true">
      <Image src={`/logos/platforms/${src}`} alt="" width={20} height={20} className="h-5 w-5 object-contain" />
    </span>
  );
}

/** "split": heading left, intro right. "side": stacked, for the narrow sticky column. */
function Head({ s, side = false, children }: { s: Section; side?: boolean; children?: React.ReactNode }) {
  const intro = s.intro.map((p) => <p key={p} className="leading-relaxed opacity-85"><Txt>{p}</Txt></p>);
  const right = intro.length > 0 || children;
  return (
    <header data-reveal className={side ? "lg:sticky lg:top-28 lg:col-span-4 lg:self-start" : "grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-12"}>
      <div className={side ? "" : right ? "lg:col-span-7" : "lg:col-span-9"}>
        {s.eyebrow && <span className="eyebrow mb-4">{s.eyebrow}</span>}
        <h2 className="svc-h2">{s.h2.join(" ")}</h2>
      </div>
      {right && <div className={side ? "mt-5 space-y-5" : "space-y-4 lg:col-span-5"}>{intro}{children}</div>}
    </header>
  );
}

function Problem({ s, cards }: { s: Section; cards: Card[] }) {
  return (
    <div className="grid gap-9 lg:grid-cols-12 lg:gap-12">
      <Head s={s} side />
      <ul data-stagger className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
        {cards.map((c) => (
          <li key={c.title} className="card flex gap-4 p-5 sm:block md:p-7">
            <Cross className="h-7 w-7 shrink-0 text-brand" />
            <div className="pt-1 sm:pt-5">
              <h3 className="h-card">{c.title}</h3>
              <Body c={c} className="mt-2" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Included({ s, cards }: { s: Section; cards: Card[] }) {
  const parts = cards.filter((c) => !c.list.length);
  const lists = cards.filter((c) => c.list.length);
  return (
    <>
      <Head s={s} />
      <ul data-stagger className="svc-gap grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
        {parts.map((c) => (
          <li key={c.title} className="border-t-2 border-ink pt-5">
            <h3 className="h-card">{c.title}</h3>
            <Body c={c} className="mt-2.5" />
          </li>
        ))}
      </ul>
      {lists.map((c) => (
        <div key={c.title} data-reveal className="band-dark mt-10 grid gap-7 rounded-[26px] p-6 md:p-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <h3 className="font-display text-2xl font-semibold leading-tight tracking-[-0.035em] md:text-3xl">{c.title}</h3>
            {c.body.map((p) => <p key={p} className="mt-4 leading-relaxed text-paper/75"><Txt>{p}</Txt></p>)}
          </div>
          <ul className="lg:col-span-8 sm:columns-2 sm:gap-10">
            {c.list.map((l) => <li key={l} className="flex break-inside-avoid gap-3 border-b border-paper/14 py-3 leading-snug text-paper/90"><Check className="mt-0.5 shrink-0 text-[#ff6b66]" />{l}</li>)}
          </ul>
        </div>
      ))}
    </>
  );
}

function Steps({ s, steps, cta }: { s: Section; steps: Step[]; cta?: string }) {
  return (
    <>
      <Head s={s} />
      <ol data-stagger className="svc-steps svc-gap">
        {steps.map((x, i) => (
          <li key={i}>
            <span className="svc-num" aria-hidden="true">{i + 1}</span>
            <div>
              {x.title && <h3 className="h-card">{x.title}</h3>}
              <p className="mt-2 leading-relaxed text-ink-2">{x.body}</p>
            </div>
          </li>
        ))}
      </ol>
      {cta && <div className="mt-10" data-reveal><BookButton loc="section_cta" label={cta} /></div>}
    </>
  );
}

function Measure({ s, cards }: { s: Section; cards: Card[] }) {
  // A lone paragraph on the last card speaks for the whole section, so it sits under both lists.
  const note = cards.flatMap((c) => c.body);
  return (
    <>
      <Head s={s} />
      <div data-stagger className="svc-gap grid gap-4 md:grid-cols-2">
        {cards.map((c) => (
          <div key={c.title} className="card flex flex-col p-6 md:p-8">
            <h3 className="font-display text-2xl font-semibold tracking-[-0.03em]">{c.title}</h3>
            <ul className="mt-4 divide-y divide-line border-t border-line">
              {c.list.map((l) => <li key={l} className="flex gap-3 py-3 leading-snug text-ink-2"><Check className="mt-0.5 shrink-0 text-brand" />{l}</li>)}
            </ul>
            {c.links?.map((l) => (
              <Link key={l} href="/case-studies/petsinn" className="mt-auto inline-flex min-h-11 items-center gap-2 pt-2 font-semibold text-brand-ink underline-offset-4 hover:underline">{l} <ArrowUpRight /></Link>
            ))}
          </div>
        ))}
      </div>
      {note.map((p) => <p key={p} className="mt-7 max-w-3xl border-l-2 border-brand pl-5 leading-relaxed text-ink-2"><Txt>{p}</Txt></p>)}
    </>
  );
}

function Tools({ s, cards }: { s: Section; cards: Card[] }) {
  return (
    <div className="grid gap-9 lg:grid-cols-12 lg:gap-12">
      <Head s={s} side />
      <ul data-stagger className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
        {cards.map((c) => {
          const logo = LOGOS.find(([re]) => re.test(c.title))?.[1];
          return (
            <li key={c.title} className="flex gap-4 border-t border-line py-5">
              {logo ? <Logo src={logo} /> : <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white font-display font-semibold ring-1 ring-line">{c.title[0]}</span>}
              <div>
                <h3 className="h-card">{c.title}</h3>
                <Body c={c} className="mt-1" />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Rows({ s, cards }: { s: Section; cards: Card[] }) {
  return (
    <>
      <Head s={s} />
      <ul data-stagger className="svc-gap border-b border-line">
        {cards.map((c) => (
          <li key={c.title} className="grid gap-2 border-t border-line py-6 md:grid-cols-12 md:gap-12 md:py-7">
            <h3 className="font-display text-[1.45rem] font-semibold leading-tight tracking-[-0.03em] md:col-span-5 md:text-[1.7rem]">{c.title}</h3>
            <div className="md:col-span-7"><Body c={c} className="max-w-[62ch]" /></div>
          </li>
        ))}
      </ul>
    </>
  );
}

function Proof({ s, cards }: { s: Section; cards: Card[] }) {
  const one = cards.length === 1;
  const cols = one ? "" : cards.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2";
  return (
    <>
      <Head s={s}>
        <Link href="/case-studies" className="inline-flex min-h-11 items-center gap-2 font-semibold underline-offset-4 hover:underline">View all case studies <ArrowUpRight /></Link>
      </Head>
      <div data-stagger className={`svc-gap grid gap-4 ${cols}`}>
        {cards.map((c) => {
          const w = workFor(c.title);
          if (!w) return null;
          const [name, ...tags] = c.title.split(" · ");
          const art = w.shot || w.logo;
          const title = (
            <>
              <p className={`label ${art ? "" : "!text-ink/75"}`}>{tags.join(" · ")}</p>
              <h3 className={`mt-1.5 font-display font-semibold leading-tight tracking-[-0.03em] ${one ? "text-2xl lg:text-4xl" : art ? "text-[1.45rem]" : "text-[1.7rem]"}`}>{name}</h3>
            </>
          );
          return (
            <Link key={c.title} href={`/case-studies/${w.slug}`} className={`card group flex flex-col overflow-hidden ${one ? "lg:grid lg:grid-cols-2" : ""}`}>
              <div className={`work-media relative grid overflow-hidden ${art ? "aspect-[16/10] shrink-0 place-items-center" : "min-h-36 grow items-end p-6 md:min-h-52"} ${one ? "lg:h-full" : ""} ${one && !art ? "lg:min-h-80 lg:p-12" : ""}`} style={{ background: w.tint }}>
                {w.metric && <span className="result-badge absolute left-4 top-4 z-10">{w.metric}</span>}
                {w.shot ? (
                  <Image src={w.shot} alt={`${w.name} website homepage`} fill sizes={one ? "(max-width: 1024px) 100vw, 660px" : "(max-width: 768px) 100vw, 660px"} className="object-cover object-top" />
                ) : w.logo ? (
                  <Image src={w.logo.src} alt={`${w.name} logo`} width={w.logo.w} height={w.logo.h} className="h-[42%] w-auto object-contain" />
                ) : (
                  <div>{title}</div>
                )}
              </div>
              <div className={`flex flex-col p-6 ${art ? "flex-1" : ""} ${one ? "lg:justify-center lg:p-12" : ""}`}>
                {art && title}
                <Body c={c} className={art ? "mt-3" : ""} />
                <span className={`inline-flex items-center gap-2 pt-5 font-semibold text-brand-ink ${one ? "" : "mt-auto"}`}>Read the case study <ArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
              </div>
            </Link>
          );
        })}
      </div>
    </>
  );
}

function Related({ s, cards }: { s: Section; cards: Card[] }) {
  return (
    <>
      <Head s={s} />
      <div data-stagger className="svc-gap grid gap-4 md:grid-cols-3">
        {cards.map((c) => {
          const svc = serviceFor(c.title);
          if (!svc) return null;
          return (
            <Link key={c.title} href={`/services/${svc.slug}`} className="card group flex flex-col p-3">
              <div className="hidden md:block"><Vignette kind={svc.vignette} /></div>
              <div className="flex-1 p-3 md:p-4">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="h-card transition-colors group-hover:text-brand-ink">{c.title}</h3>
                  <ArrowUpRight className="mt-1 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
                </div>
                <Body c={c} className="mt-2" />
              </div>
            </Link>
          );
        })}
      </div>
    </>
  );
}

function render(s: Section, i: number) {
  const steps = s.items.find((x) => x.type === "steps");
  const cta = s.items.find((x) => x.type === "cta");
  const faq = s.items.find((x) => x.type === "faq");
  const cards = s.items.flatMap((x) => (x.type === "cards" ? x.data : []));
  if (steps?.type === "steps") return <Steps s={s} steps={steps.data} cta={cta?.type === "cta" ? cta.data[0] : undefined} />;
  if (faq?.type === "faq")
    return (
      <div className="grid gap-9 lg:grid-cols-12 lg:gap-12">
        <Head s={s} side><WhatsAppButton loc="service_faq" label="Ask me on WhatsApp" /></Head>
        <div className="lg:col-span-8"><Faq items={faq.data} /></div>
      </div>
    );
  if (i === 0) return <Problem s={s} cards={cards} />;
  if (i === 1) return <Included s={s} cards={cards} />;
  if (s.eyebrow === "Measurement") return <Measure s={s} cards={cards} />;
  if (s.eyebrow === "Tools & Platforms") return <Tools s={s} cards={cards} />;
  if (s.eyebrow === "Proof") return <Proof s={s} cards={cards} />;
  if (!s.eyebrow) return <Related s={s} cards={cards} />;
  return <Rows s={s} cards={cards} />;
}

export default function ServiceBody({ sections }: { sections: Section[] }) {
  return (
    <>
      {sections.map((s, i) => (
        <section key={s.h2.join(" ")} id={slugify(s.h2.join(" "))} className={`scroll-mt-16 py-14 md:py-24 ${s.eyebrow === "Proof" ? "band-dark" : i % 2 ? "bg-paper-2/60" : ""}`}>
          <div className="wrap">{render(s, i)}</div>
        </section>
      ))}
    </>
  );
}
