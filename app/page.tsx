import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import MotionServiceCard from "@/components/motion/MotionServiceCard";
import Carousel from "@/components/Carousel";
import ServicePanels from "@/components/ServicePanels";
import ProfitCheck from "@/components/ProfitCheck";
import Process from "@/components/Process";
import Signal from "@/components/Signal";
import { Faq } from "@/components/Sections";
import { ArrowUpRight, BookButton, Check, Cross, Mark, WhatsAppButton } from "@/components/ui";
import { AEO_SUMMARY, CLIENT_MARKS, HOME_FAQ, SITE, STATS, TESTIMONIALS, WORK } from "@/lib/site";
import { JsonLd, faqSchema } from "@/lib/schema";

// Title + description kept identical to the live homepage (SEO continuity).
export const metadata: Metadata = {
  title: "Umer Iftikhar | Performance Marketing Specialist & Web Developer",
  description: "Performance marketing specialist and web developer helping brands grow revenue with Meta Ads, Google Ads, SEO, Shopify, analytics and conversion-focused websites.",
  alternates: { canonical: "/" },
};

const FIT = ["You sell online or need leads, and want them measured.", "You have a monthly ad budget to test with.", "You want one person accountable for ads, site and tracking."];
const NOT_FIT = ["You want followers and likes, not sales.", "You need results this week with no testing budget.", "You only need social posts or a logo."];

const PROMISES = ["Free call", "You keep your ad accounts", "Clients in Pakistan and abroad"];
const FEATURED = ["petsinn", "gul-khan", "sputnik", "gulkhan-pk"].map((slug) => WORK.find((w) => w.slug === slug)!);
const MORE = WORK.filter((w) => !FEATURED.includes(w));

function Head({ badge, title, id, children }: { badge: string; title: React.ReactNode; id: string; children?: React.ReactNode }) {
  return (
    <div className="mb-10 grid gap-6 md:mb-14 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-8">
        <span className="eyebrow">{badge}</span>
        <h2 id={id} className="h-sec mt-5 max-w-[17ch]">{title}</h2>
      </div>
      {children && <div className="lg:col-span-4">{children}</div>}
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

      {/* HERO: clicks drift in, buyers join the rising line */}
      <section className="hero band-dark relative isolate overflow-hidden">
        <Signal scene="stream" />
        <div className="wrap relative flex flex-1 flex-col justify-center py-10">
          {SITE.available && <div className="xl:hidden"><span className="eyebrow">Available for new projects</span></div>}
          <h1 className="mt-6">
            <span className="mb-5 block font-sans text-base font-medium tracking-normal text-paper/80">Umer Iftikhar, Performance Marketing Specialist &amp; Web Developer</span>{" "}
            <span className="display block">
              <span className="block">Paid ads that</span>{" "}
              <span className="mark mark-load" data-on="true">pay you back.</span>
            </span>
          </h1>
          <p className="mt-8 max-w-[38ch] text-lg leading-relaxed text-paper/85 md:text-xl">I run Meta Ads, Google Ads and SEO, then build the site and tracking that make them pay.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <BookButton loc="hero" />
            <WhatsAppButton loc="hero" className="btn-ghost-light" />
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-paper/75">
            {PROMISES.map((p) => <li key={p} className="flex items-center gap-2"><Check className="text-brand" />{p}</li>)}
          </ul>
        </div>
        <div className="wrap relative">
          <ul className="hero-stats">
            {STATS.map((s) => {
              const inner = (
                <>
                  <p className="font-display text-3xl font-semibold tracking-[-0.045em] md:text-[2.6rem] md:leading-none">
                    {s.value.toLocaleString("en-US")}{s.suffix}
                  </p>
                  <p className="mt-1.5 text-sm text-paper/75">{s.label}</p>
                </>
              );
              return <li key={s.label}>{s.label.includes("PetsInn") ? <Link href="/case-studies/petsinn" className="group block hover:[&_p:last-child]:underline">{inner}</Link> : inner}</li>;
            })}
          </ul>
        </div>
      </section>

      {/* LOGO MARQUEE */}
      <section aria-labelledby="clients-title" className="py-10 md:py-12">
        <h2 id="clients-title" className="wrap mb-6 font-sans text-base text-muted">Some of the brands I work with</h2>
        <div className="marquee" data-anim>
          <Marks />
          <Marks hidden />
        </div>
      </section>

      {/* SERVICES */}
      <section aria-labelledby="services-title" className="py-16 md:py-24">
        <div className="wrap">
          <Head id="services-title" badge="Services" title={<>Everything between the ad and <Mark>the sale.</Mark></>}>
            <p className="max-w-[40ch] text-lg text-ink-2">Ads fail when the page, the offer or the tracking is broken. I fix all of them, so nobody blames anybody.</p>
            <Link href="/services" className="btn btn-ghost btn-sm mt-5">All services <ArrowUpRight /></Link>
          </Head>
          <ServicePanels />
          <div className="mt-4" data-reveal><MotionServiceCard wide /></div>
        </div>
      </section>

      {/* PROFIT CHECK: interactive proof of how I think about ad money */}
      <section aria-labelledby="profit-title" className="band-red rounded-t-[32px] py-16 md:py-24">
        <div className="wrap">
          <Head id="profit-title" badge="Profit check" title={<>A 2x ROAS can still <Mark>lose you money.</Mark></>}>
            <p className="max-w-[40ch] text-lg text-white">Your dashboard says the ads work. Your bank account might disagree. Put in your own numbers.</p>
          </Head>
          <ProfitCheck />
        </div>
      </section>

      {/* WORK */}
      <section aria-labelledby="work-title" className="band-dark py-16 md:py-24">
        <div className="wrap">
          <Head id="work-title" badge="Selected work" title={<>Brands I&apos;ve <Mark>grown.</Mark></>}>
            <Link href="/case-studies" className="btn btn-ghost btn-sm">All {WORK.length} case studies <ArrowUpRight /></Link>
          </Head>
          <ol className="stack space-y-5">
            {FEATURED.map((w, i) => (
              <li key={w.slug} style={{ "--i": i } as React.CSSProperties}>
                <Link href={`/case-studies/${w.slug}`} className="stack-card group">
                  <div className="flex flex-col p-6 sm:p-9">
                    <p className="text-paper/75">{w.sector}</p>
                    <h3 className="mt-3 text-[clamp(1.9rem,3.6vw,3.2rem)] font-semibold leading-none tracking-[-0.045em]">{w.name}</h3>
                    <p className="mt-4 max-w-[38ch] text-lg leading-snug text-paper/85">{w.line}</p>
                    <div className="mt-6 flex items-end justify-between gap-4 md:mt-auto">
                      <p className="tag leading-relaxed text-paper/75">{w.role.join(" / ")}</p>
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-paper text-ink transition-colors group-hover:bg-brand group-hover:text-white"><ArrowUpRight /></span>
                    </div>
                  </div>
                  {w.shot ? (
                    <div className="stack-media order-first md:order-none">
                      <Image src={w.shot} alt={`${w.name} website homepage`} fill sizes="(max-width: 900px) 100vw, 760px" className="object-cover object-top" />
                    </div>
                  ) : (
                    <div className="stack-media order-first grid place-items-center bg-[#d32f2f] text-white md:order-none">
                      <p className="text-center font-display text-[clamp(6rem,17vw,15rem)] font-semibold leading-[0.8] tracking-[-0.07em]">8x+</p>
                      <span className="absolute bottom-5 left-6 text-lg font-semibold">Return on ad spend</span>
                      {w.logo && <Image src={w.logo.src} alt="" width={w.logo.w} height={w.logo.h} className="absolute right-5 top-5 h-14 w-auto rounded-xl bg-white p-2" />}
                    </div>
                  )}
                </Link>
              </li>
            ))}
          </ol>
          <ul className="mt-10 grid gap-x-8 md:grid-cols-3">
            {MORE.map((w) => (
              <li key={w.slug} className="border-t border-paper/20">
                <Link href={`/case-studies/${w.slug}`} className="group flex min-h-20 items-center justify-between gap-4 py-4">
                  <span><span className="block font-display text-xl font-semibold tracking-[-0.03em] group-hover:underline">{w.name}</span><span className="text-sm text-paper/75">{w.sector}</span></span>
                  <ArrowUpRight className="shrink-0" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Process />

      {/* FIT */}
      <section aria-labelledby="fit-title" className="py-16 md:py-24">
        <div className="wrap">
          <Head id="fit-title" badge="Is this for you?" title={<>I say no when it <Mark>won&apos;t pay.</Mark></>} />
          <div className="grid gap-4 md:grid-cols-12">
            <div className="rounded-[26px] bg-ink p-7 text-paper sm:p-10 md:col-span-7">
              <h3 className="text-3xl font-semibold tracking-[-0.04em]">We should talk if</h3>
              <ul className="mt-6 divide-y divide-paper/15 text-lg">{FIT.map((f) => <li key={f} className="flex gap-3 py-4"><Check className="mt-1 shrink-0 text-[#5fd08d]" />{f}</li>)}</ul>
              <div className="mt-6"><BookButton loc="fit" /></div>
            </div>
            <div className="rounded-[26px] p-7 ring-1 ring-line sm:p-10 md:col-span-5">
              <h3 className="text-3xl font-semibold tracking-[-0.04em]">Save your money if</h3>
              <ul className="mt-6 divide-y divide-line text-lg text-ink-2">{NOT_FIT.map((f) => <li key={f} className="flex gap-3 py-4"><Cross className="mt-1 shrink-0 text-brand-ink" />{f}</li>)}</ul>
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
      <section aria-labelledby="faq-title" className="bg-paper-2 py-16 md:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="eyebrow">FAQ</span>
            <h2 id="faq-title" className="h-sec mt-5">Before <Mark>you book.</Mark></h2>
            <div className="mt-8 max-w-md">
              <h3 className="text-xl font-semibold tracking-[-0.03em]">About Umer</h3>
              <p className="mt-2 leading-relaxed text-ink-2">{AEO_SUMMARY}</p>
              <Link href="/about" className="mt-3 inline-flex min-h-11 items-center gap-1 font-semibold text-brand-ink">More about me <ArrowUpRight /></Link>
            </div>
          </div>
          <div className="faq-spine lg:col-span-7">
            <Faq items={HOME_FAQ} />
          </div>
        </div>
      </section>

      <CtaBand loc="home_final" />
    </>
  );
}
