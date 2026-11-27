import type { Metadata } from "next";
import Image from "next/image";
import { WhatsAppButton } from "@/components/ui";
import MotionFx from "@/components/motion/MotionFx";
import HeroReel from "@/components/motion/HeroReel";
import Configurator from "@/components/motion/Configurator";
import Mock from "@/components/motion/Mock";
import ProjectPreview from "@/components/motion/ProjectPreview";
import QuoteForm from "@/components/motion/QuoteForm";
import { STYLES } from "@/lib/motion-demos";
import { MOTION_GRAPHICS } from "@/lib/site";
import { JsonLd, breadcrumbs, serviceSchema } from "@/lib/schema";

// Motion websites for any industry. The previews are live code with fictional sample brands (labelled on the page);
// the one real build (SMOKE & STACK, a concept) sits behind a "Preview the build" button. Pricing is quote-based.
const TITLE = "Motion Graphics Services for Websites & Ads";
const DESCRIPTION = "Bring your website, ads, and product demos to life with affordable motion graphics services. Tell us what you need and get a project quote.";
const PATH = MOTION_GRAPHICS.path;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH },
};

// Which sample industry demonstrates each style in the "Styles I build" rows.
const ROW_INDUSTRY: Record<string, string> = { kinetic: "restaurant", parallax: "travel", "3d": "realestate", scroll: "fitness", transition: "fashion", micro: "saas", gallery: "fashion", loader: "saas" };

const OFFER = [
  { name: "A hero moment", line: "One animation at the top of your site. The fastest way to start." },
  { name: "A scroll story", line: "One product or feature, told as people scroll." },
  { name: "A full motion site", line: "Design and build, with every section moving." },
];

/* Paper plane from 21st.dev "Animated State Icons" (dev.yadhakim), ported to a CSS-only loop. */
function SendIcon() {
  return (
    <svg className="mx-send" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <g className="mx-send-plane">
        <path d="M34 6L16 20l-6-2L34 6z" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M34 6L22 34l-6-14" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

export default function MotionGraphicsPage() {
  return (
    <div className="mx">
      <JsonLd data={[serviceSchema(MOTION_GRAPHICS.name, DESCRIPTION, PATH), breadcrumbs([{ name: "Services", path: "/services" }, { name: MOTION_GRAPHICS.name, path: PATH }])]} />

      {/* 1. Hero: range first, a live reel of industries x motion styles */}
      <section className="mx-hero" aria-labelledby="mx-title">
        <div className="wrap mx-hero-grid">
          <div className="mx-copy">
            <h1 id="mx-title" className="mx-h1">
              Websites that <span className="whitespace-nowrap"><span className="mx-kinetic" data-kinetic>{"move".split("").map((ch, i) => <span key={i}>{ch}</span>)}</span>,</span> for any industry.
            </h1>
            <p className="mx-lede mt-6 max-w-[34ch]">Motion graphics services and award-style motion websites, built for your brand.</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#quote" className="btn btn-primary" data-cta="get_quote" data-loc="mg_hero" data-cursor="Go">Get a Quote</a>
              <a href="#build" className="btn btn-ghost-light" data-cta="see_motion" data-loc="mg_hero">See the Motion</a>
            </div>
          </div>
          <HeroReel />
        </div>
      </section>

      {/* 2. Build your preview */}
      <section id="build" aria-labelledby="build-title" className="mx-section scroll-mt-20">
        <div className="wrap">
          <div className="mx-head" data-reveal>
            <h2 id="build-title" className="mx-h2">Pick an industry. Pick a motion.</h2>
            <p className="mx-lede">Every preview is live code, not a video.</p>
          </div>
          <Configurator />
        </div>
      </section>

      {/* 3. Styles I build: hover rows, each previewing its style */}
      <section aria-labelledby="styles-title" className="mx-section">
        <div className="wrap">
          <h2 id="styles-title" className="mx-h2">Styles I build</h2>
          <ul className="mx-rows" data-hover-list>
            {STYLES.map((s, i) => (
              <li key={s.id} className="mx-row" data-preview={i} data-cursor="Look">
                <span className="mx-row-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="mx-row-name">{s.name}</span>
                <span className="mx-row-line">{s.line}</span>
                <span className="mx-row-media"><Mock industry={ROW_INDUSTRY[s.id]} style={s.id} label={false} /></span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mx-preview" aria-hidden="true">
          {STYLES.map((s, i) => <div key={s.id} className="mx-preview-item" data-preview-item={i}><Mock industry={ROW_INDUSTRY[s.id]} style={s.id} label={false} /></div>)}
        </div>
      </section>

      {/* 4. One build, on request */}
      <section aria-labelledby="work-title" className="mx-section">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5" data-reveal>
            <h2 id="work-title" className="mx-h2">See one I built.</h2>
            <p className="mx-lede mt-6 max-w-[36ch]">SMOKE &amp; STACK, a restaurant concept. A 3D burger that comes apart, layer by layer, as you scroll.</p>
            <div className="mt-8"><ProjectPreview /></div>
          </div>
          <figure className="mx-still lg:col-span-7" data-parallax="30" data-cursor="View">
            <Image src="/work/smoke-stack/poster.jpg" alt="SMOKE & STACK home screen with a 3D burger" width={1120} height={700} sizes="(min-width: 1024px) 56vw, 92vw" />
          </figure>
        </div>
      </section>

      {/* 5. Offer: start small */}
      <section aria-labelledby="offer-title" className="mx-section">
        <div className="wrap">
          <h2 id="offer-title" className="mx-h2">Start with one moving part.</h2>
          <ol className="mx-offer" data-stagger>
            {OFFER.map((o, i) => (
              <li key={o.name}>
                <span className="mx-row-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="mx-offer-name">{o.name}</span>
                <span className="mx-row-line">{o.line}</span>
              </li>
            ))}
          </ol>
          <p className="mx-note">Quotes depend on scope, length and deliverables.</p>
        </div>
      </section>

      {/* 6. CTA + inquiry */}
      <section id="quote" data-final-cta aria-labelledby="quote-title" className="mx-section mx-cta scroll-mt-20">
        <div className="wrap">
          <h2 id="quote-title" className="mx-fill" data-fill>
            <span className="mx-fill-base">Let&apos;s make it move.</span>
            <span className="mx-fill-clip" aria-hidden="true"><span className="mx-fill-top">Let&apos;s make it move.</span></span>
          </h2>
          <div className="mt-12 grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="mx-lede">Tell me your industry and what you want to animate. I reply personally with a quote.</p>
              <a href="#quote-form" className="mx-orb" data-magnetic-orb data-cta="get_quote" data-loc="mg_cta_orb" data-cursor="Go">
                <span>Get a Quote</span>
                <SendIcon />
              </a>
            </div>
            <div id="quote-form" className="scroll-mt-28 lg:col-span-7">
              <div className="mx-form">
                <QuoteForm />
                <div className="mt-5 border-t border-paper/15 pt-5 text-center">
                  <WhatsAppButton loc="mg_quote" className="btn-ghost-light btn-sm" label="Prefer WhatsApp?" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-cursor" aria-hidden="true"><span className="mx-cursor-label" /></div>
      <MotionFx />
    </div>
  );
}
