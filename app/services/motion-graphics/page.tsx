import type { Metadata } from "next";
import MotionDemo from "@/components/MotionDemo";
import MotionSamples from "@/components/MotionSamples";
import LeadForm from "@/components/LeadForm";
import { Arrow, Breadcrumbs, WhatsAppButton } from "@/components/ui";
import { MOTION_GRAPHICS } from "@/lib/site";
import { JsonLd, breadcrumbs, serviceSchema } from "@/lib/schema";

// Standalone landing page (static route wins over /services/[slug]). Pricing is quote-based: no confirmed prices exist.
const TITLE = "Motion Graphics Services for Websites & Ads";
const DESCRIPTION = "Bring your website, ads, and product demos to life with affordable motion graphics services. Tell us what you need and get a project quote.";
const PATH = MOTION_GRAPHICS.path;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH },
};

const STEPS = [
  ["Start with one", "A single hero or ad animation, scoped to one feature."],
  ["See it work", "Put it live and watch how visitors respond."],
  ["Add more", "Extend it into ads, explainers or a full set when you're ready."],
];

function QuoteButton({ loc }: { loc: string }) {
  return (
    <a href="#quote" className="btn btn-primary" data-cta="get_quote" data-loc={loc}>
      Get a Quote <Arrow />
    </a>
  );
}

export default function MotionGraphicsPage() {
  return (
    <>
      <JsonLd data={[serviceSchema(MOTION_GRAPHICS.name, DESCRIPTION, PATH), breadcrumbs([{ name: "Services", path: "/services" }, { name: MOTION_GRAPHICS.name, path: PATH }])]} />

      {/* 1 + 2. HERO with the before/after demo */}
      <section className="relative overflow-clip pb-14 pt-28 md:pb-20 md:pt-36">
        <div aria-hidden="true" className="pointer-events-none absolute -right-48 -top-32 h-[560px] w-[560px] rounded-full bg-[radial-gradient(closest-side,rgba(229,57,53,.15),transparent)]" />
        <div className="wrap relative grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Breadcrumbs items={[{ name: "Services", path: "/services" }, { name: MOTION_GRAPHICS.name }]} />
            <span className="eyebrow">Motion graphics</span>
            <h1 className="mt-4 text-[clamp(2.3rem,5vw,4rem)] font-bold leading-[0.98] tracking-[-0.045em] text-balance">
              Still using a static hero to explain <span className="text-brand">your product?</span>
            </h1>
            <p className="lede mt-6 max-w-[38ch]">My motion graphics services turn that screenshot into a few seconds that show how your product works.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <QuoteButton loc="mg_hero" />
              <a href="#demo" data-play-demo className="btn btn-ghost" data-cta="see_motion" data-loc="mg_hero">
                See the Motion
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3.5 2.2v9.6a.6.6 0 0 0 .9.5l7.6-4.8a.6.6 0 0 0 0-1L4.4 1.7a.6.6 0 0 0-.9.5z" fill="currentColor" /></svg>
              </a>
            </div>
            <p className="mt-5 text-sm text-muted">Start with one animation. Add more when it earns its place.</p>
          </div>
          <div id="demo" className="scroll-mt-28 lg:col-span-7">
            <MotionDemo />
          </div>
        </div>
      </section>

      {/* 3. WHAT I MAKE */}
      <section aria-labelledby="make-title" className="bg-paper-2/70 py-14 md:py-20">
        <div className="wrap">
          <div className="mb-8 md:mb-10" data-reveal>
            <span className="eyebrow">What I make</span>
            <h2 id="make-title" className="h-sec mt-4 max-w-[18ch]">Motion for the places buyers look.</h2>
          </div>
          <MotionSamples />
        </div>
      </section>

      {/* 4. PRICING + INQUIRY */}
      <section id="quote" data-final-cta aria-labelledby="quote-title" className="band-dark relative scroll-mt-20 overflow-clip py-16 md:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(229,57,53,.25),transparent)]" />
        <div className="wrap relative grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6" data-reveal>
            <span className="eyebrow">Pricing</span>
            <h2 id="quote-title" className="h-sec mt-5 max-w-[14ch]">Start small. Scale when it works.</h2>
            <p className="lede mt-6 max-w-xl">Every quote depends on scope, length and deliverables. Tell me what you need and I&apos;ll reply with a project quote.</p>
            <ol className="mt-10 grid gap-4 sm:grid-cols-3">
              {STEPS.map(([t, d], i) => (
                <li key={t} className="border-t border-paper/20 pt-4">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-brand text-xs font-semibold text-white">{i + 1}</span>
                  <p className="mt-2 font-semibold">{t}</p>
                  <p className="mt-1 text-[0.95rem] text-paper/75">{d}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-6" data-reveal>
            <div className="rounded-3xl bg-paper/[0.04] p-6 ring-1 ring-paper/15 sm:p-8">
              <p className="mb-5 text-lg font-semibold">Tell me about your project</p>
              <LeadForm dark loc="mg_quote_form" service={MOTION_GRAPHICS.name} submitLabel="Get a Quote" />
              <div className="mt-5 border-t border-paper/15 pt-5 text-center">
                <WhatsAppButton loc="mg_quote" className="btn-ghost-light btn-sm" label="Prefer WhatsApp?" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
