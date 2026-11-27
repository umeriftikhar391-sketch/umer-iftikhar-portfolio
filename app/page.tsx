import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Vignette from "@/components/Vignette";
import CtaBand from "@/components/CtaBand";
import MotionServiceCard from "@/components/motion/MotionServiceCard";
import Carousel from "@/components/Carousel";
import WorkCard from "@/components/WorkCard";
import { Faq } from "@/components/Sections";
import { ArrowUpRight, AvailablePill, BookButton, Check, Cross, WhatsAppButton } from "@/components/ui";
import { AEO_SUMMARY, CLIENT_MARKS, HOME_FAQ, SERVICES, SITE, STATS, TESTIMONIALS, WORK } from "@/lib/site";
import { JsonLd, faqSchema } from "@/lib/schema";

// Title + description kept identical to the live homepage (SEO continuity).
export const metadata: Metadata = {
  title: "Umer Iftikhar | Performance Marketing Specialist & Web Developer",
  description: "Performance marketing specialist and web developer helping brands grow revenue with Meta Ads, Google Ads, SEO, Shopify, analytics and conversion-focused websites.",
  alternates: { canonical: "/" },
};

const PROCESS = [
  ["Diagnose", "Audit your ads, site and tracking to find where money leaks."],
  ["Plan", "Pick the channels, pages and automations that move your numbers."],
  ["Build", "Tracking first, then campaigns and pages, launched together."],
  ["Scale", "Cut what loses, scale what wins, report in plain numbers."],
];
const FIT = ["You sell online or need leads, and want them measured.", "You have a monthly ad budget to test with.", "You want one person accountable for ads, site and tracking."];
const NOT_FIT = ["You want followers and likes, not sales.", "You need results this week with no testing budget.", "You only need social posts or a logo."];

function Head({ badge, title, id, action }: { badge: string; title: string; id: string; action?: React.ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-5 md:mb-10" data-reveal>
      <div>
        <span className="eyebrow">{badge}</span>
        <h2 id={id} className="h-sec mt-4 max-w-[18ch]">{title}</h2>
      </div>
      {action}
    </div>
  );
}

function Marks({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="marquee__track" aria-hidden={hidden || undefined}>
      {CLIENT_MARKS.map((m) => (
        <li key={m.name} className="flex h-14 shrink-0 items-center">
          {m.logo ? (
            <Image src={m.logo.src} alt={hidden ? "" : `${m.name} logo`} width={m.logo.w} height={m.logo.h} className="logo-mono h-11 w-auto md:h-12" />
          ) : (
            <span className="wordmark">{m.name}</span>
          )}
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <>
      <JsonLd data={faqSchema(HOME_FAQ)} />

      {/* HERO (stats live here, once) */}
      <section className="relative isolate overflow-hidden bg-[radial-gradient(60%_60%_at_85%_30%,rgba(229,57,53,.22),transparent_70%),radial-gradient(40%_40%_at_70%_85%,rgba(249,207,180,.5),transparent_70%)] pb-10 pt-28 md:pb-14 md:pt-36">
        <div className="wrap">
          <div className="flex flex-wrap items-center gap-3">
            {SITE.available && <span className="xl:hidden"><AvailablePill /></span>}
            <span className="label">Karachi → clients worldwide</span>
          </div>
          <h1 className="mt-6">
            <span className="mb-4 block text-sm font-medium text-ink-2">Umer Iftikhar · Performance Marketing Specialist &amp; Web Developer</span>{" "}
            <span className="display rise block max-w-[11ch]">
              <span>Paid ads</span>{" "}<span>that pay</span>{" "}<span>
                you back<span className="text-brand">.</span>
              </span>
            </span>
          </h1>
          <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="lede max-w-[34ch] text-ink">I run Meta Ads, Google Ads and SEO, then build the site and tracking that make them pay.</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <BookButton loc="hero" />
                <WhatsAppButton loc="hero" />
              </div>
            </div>
            <Link href="/case-studies/petsinn" className="card group flex items-center gap-4 p-4 pr-5 md:max-w-xs">
              <Image src="/logos/clients/petsinn.webp" alt="PetsInn logo" width={264} height={240} className="h-12 w-auto" />
              <span>
                <span className="result-badge">8x+ ROAS</span>
                <span className="mt-1 block text-sm text-ink-2">PetsInn · Shopify + Meta Ads</span>
              </span>
              <ArrowUpRight className="ml-auto text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
            </Link>
          </div>
          <ul data-stagger className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
            {STATS.map((s) => (
              <li key={s.label} className="rounded-2xl bg-white/70 p-4 ring-1 ring-line md:p-5">
                <p className="text-3xl font-bold tracking-[-0.04em] md:text-4xl">
                  <span data-count={s.value}>{s.value.toLocaleString("en-US")}</span>
                  <span className="text-brand">{s.suffix}</span>
                </p>
                <p className="mt-1 text-sm text-muted">{s.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* LOGO MARQUEE */}
      <section aria-labelledby="clients-title" className="py-8">
        <h2 id="clients-title" className="wrap label mb-4">Brands I&apos;ve helped grow</h2>
        <div className="marquee" data-anim>
          <Marks />
          <Marks hidden />
        </div>
      </section>

      {/* SERVICES CAROUSEL */}
      <section aria-labelledby="services-title" className="py-14 md:py-20">
        <div className="wrap">
          <Head id="services-title" badge="Services" title="Everything between the ad and the sale." action={<Link href="/services" className="btn btn-ghost btn-sm">All services <ArrowUpRight /></Link>} />
          <Carousel label="Services" itemClass="w-[80%] sm:w-[44%] lg:w-[30%]">
            {SERVICES.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="card group flex h-full flex-col p-5" draggable={false}>
                <Vignette kind={s.vignette} />
                <div className="mt-5 flex items-start justify-between gap-3">
                  <h3 className="text-xl font-semibold tracking-tight">{s.name}</h3>
                  <ArrowUpRight className="mt-1 shrink-0 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
                </div>
                <p className="mt-2 text-[0.97rem] leading-relaxed text-ink-2">{s.short}</p>
                {s.logos && (
                  <div className="mt-auto flex items-center gap-3 pt-5">
                    {s.logos.map((l) => <Image key={l} src={`/logos/platforms/${l}`} alt="" width={20} height={20} className="h-5 w-5 object-contain opacity-80" draggable={false} />)}
                  </div>
                )}
              </Link>
            ))}
            <MotionServiceCard />
            <Link href="/tools/roas-calculator" className="band-dark group relative flex h-full flex-col justify-between overflow-hidden rounded-[22px] p-6" draggable={false}>
              <div aria-hidden="true" className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[radial-gradient(closest-side,rgba(229,57,53,.40),transparent)]" />
              <span className="eyebrow relative w-fit">Free tool</span>
              <div className="relative mt-10">
                <h3 className="text-2xl font-semibold tracking-tight">ROAS Calculator</h3>
                <p className="mt-2 text-paper/75">Find your break-even ROAS before you spend another rupee.</p>
                <span className="mt-5 inline-flex items-center gap-2 font-semibold">Open calculator <ArrowUpRight /></span>
              </div>
            </Link>
          </Carousel>
        </div>
      </section>

      {/* WORK CAROUSEL */}
      <section aria-labelledby="work-title" className="bg-paper-2/70 py-14 md:py-20">
        <div className="wrap">
          <Head id="work-title" badge="Selected work" title="Brands I've grown." action={<Link href="/case-studies" className="btn btn-ghost btn-sm">All {WORK.length} case studies <ArrowUpRight /></Link>} />
          <Carousel label="Case studies" itemClass="w-[84%] sm:w-[47%] lg:w-[36%]">
            {WORK.map((w, i) => <WorkCard key={w.slug} w={w} i={i} total={WORK.length} heading="h3" />)}
          </Carousel>
        </div>
      </section>

      {/* HOW WE'LL WORK + FIT */}
      <section aria-labelledby="process-title" className="py-14 md:py-20">
        <div className="wrap">
          <Head id="process-title" badge="How it works" title="One person owns your whole funnel." />
          <Carousel label="Process steps" itemClass="w-[72%] sm:w-[40%] lg:w-[calc(25%-12px)]">
            {PROCESS.map(([t, d], i) => (
              <div key={t} className="card h-full p-5">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-sm font-semibold text-paper">{i + 1}</span>
                <h3 className="mt-4 text-xl font-semibold tracking-tight">{t}</h3>
                <p className="mt-1.5 text-[0.95rem] text-ink-2">{d}</p>
              </div>
            ))}
          </Carousel>
          <div className="mt-8 grid gap-4 md:grid-cols-2" data-reveal>
            <div className="rounded-[22px] bg-[#e7f4ea] p-6">
              <h3 className="font-semibold">A good fit if…</h3>
              <ul className="mt-3 space-y-2">{FIT.map((f) => <li key={f} className="flex gap-2.5 text-[0.95rem] text-ink-2"><Check className="mt-0.5 shrink-0 text-ok" />{f}</li>)}</ul>
            </div>
            <div className="rounded-[22px] bg-[#f8e3e1] p-6">
              <h3 className="font-semibold">Not a fit if…</h3>
              <ul className="mt-3 space-y-2">{NOT_FIT.map((f) => <li key={f} className="flex gap-2.5 text-[0.95rem] text-ink-2"><Cross className="mt-0.5 shrink-0 text-brand" />{f}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      {TESTIMONIALS.length > 0 && (
        <section aria-label="Testimonials" className="pb-14">
          <div className="wrap">
            <Carousel label="Testimonials">
              {TESTIMONIALS.map((t) => (
                <figure key={t.name} className="card h-full p-6">
                  <blockquote className="text-lg leading-snug">“{t.quote}”</blockquote>
                  <figcaption className="mt-4 text-sm text-muted"><strong className="text-ink">{t.name}</strong>, {t.role}, {t.company}</figcaption>
                </figure>
              ))}
            </Carousel>
          </div>
        </section>
      )}

      {/* FAQ + short about (quotable summary for AI answer engines) */}
      <section aria-labelledby="faq-title" className="bg-paper-2/70 py-14 md:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal>
            <span className="eyebrow">FAQ</span>
            <h2 id="faq-title" className="h-sec mt-4">Before you book.</h2>
            <div className="card mt-6 p-5">
              <p className="text-sm font-semibold">About Umer</p>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-2">{AEO_SUMMARY}</p>
              <Link href="/about" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-ink">More about me <ArrowUpRight /></Link>
            </div>
          </div>
          <div className="lg:col-span-7" data-reveal>
            <Faq items={HOME_FAQ} />
          </div>
        </div>
      </section>

      <CtaBand loc="home_final" />
    </>
  );
}
