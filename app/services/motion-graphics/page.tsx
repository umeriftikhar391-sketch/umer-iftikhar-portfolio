import type { Metadata } from "next";
import Image from "next/image";
import LeadForm from "@/components/LeadForm";
import { WhatsAppButton } from "@/components/ui";
import MotionStage from "@/components/motion/MotionStage";
import MotionFx from "@/components/motion/MotionFx";
import { MOTION_GRAPHICS } from "@/lib/site";
import { JsonLd, breadcrumbs, serviceSchema } from "@/lib/schema";

// Immersive landing page. The case study is a real build (SMOKE & STACK, a concept site), captured as a
// scroll-scrubbed frame sequence. No prices exist in the project, so pricing is quote-based.
const TITLE = "Motion Graphics Services for Websites & Ads";
const DESCRIPTION = "Bring your website, ads, and product demos to life with affordable motion graphics services. Tell us what you need and get a project quote.";
const PATH = MOTION_GRAPHICS.path;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH, images: [{ url: "/work/smoke-stack/poster.jpg", width: 1120, height: 700 }] },
};

const MANIFESTO = "A static page tells people what you do. A moving one shows them, and they remember it.";

const BUILDS = [
  { name: "Scroll stories", line: "Your product explained one scroll at a time." },
  { name: "3D and WebGL", line: "Objects people can turn, open and explore." },
  { name: "Kinetic type", line: "Headlines that react to the reader." },
  { name: "Micro-interactions", line: "Buttons, forms and icons that answer back." },
  { name: "Motion graphics", line: "Hero loops, animated ads and explainers." },
];

const OFFER = [
  { name: "A hero moment", line: "One animation at the top of your site. The fastest way to start." },
  { name: "A scroll story", line: "One product or feature, told as people scroll." },
  { name: "A full motion site", line: "Design and build, with every section moving." },
];

/* Animated state icons, ported from 21st.dev "Animated State Icons" (dev.yadhakim) to CSS-only loops. */
function SendIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={`mx-send ${className}`} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <g className="mx-send-plane">
        <path d="M34 6L16 20l-6-2L34 6z" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M34 6L22 34l-6-14" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
      </g>
    </svg>
  );
}
function MicroIcons() {
  return (
    <div className="mx-icons" aria-hidden="true">
      <svg viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="16" stroke="currentColor" strokeWidth="2" opacity=".25" />
        <circle className="mx-ic-spin" cx="20" cy="20" r="16" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="25 75" pathLength="100" />
        <path className="mx-ic-check" d="M12 20l6 6 10-12" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" pathLength="1" />
      </svg>
      <svg viewBox="0 0 40 40" fill="none" className="mx-ic-pp">
        <g className="mx-ic-play"><polygon points="14,10 30,20 14,30" fill="currentColor" /></g>
        <g className="mx-ic-pause"><rect x="12" y="10" width="5" height="20" rx="1.5" fill="currentColor" /><rect x="23" y="10" width="5" height="20" rx="1.5" fill="currentColor" /></g>
      </svg>
      <SendIcon className="mx-send--loop" />
    </div>
  );
}

function Preview({ i }: { i: number }) {
  if (i === 0) return <Image src="/work/smoke-stack/f040.jpg" alt="" fill sizes="360px" className="object-cover" />;
  if (i === 1) return <Image src="/work/smoke-stack/f010.jpg" alt="" fill sizes="360px" className="object-cover" />;
  if (i === 2) return <div className="mx-kin-demo"><span>m</span><span>o</span><span>v</span><span>e</span></div>;
  if (i === 3) return <MicroIcons />;
  return (
    <div className="mx-mg-demo">
      {[0, 1, 2, 3, 4].map((b) => <span key={b} style={{ animationDelay: `${b * 0.12}s` }} />)}
      <em>-30%</em>
    </div>
  );
}

export default function MotionGraphicsPage() {
  return (
    <div className="mx">
      <JsonLd data={[serviceSchema(MOTION_GRAPHICS.name, DESCRIPTION, PATH), breadcrumbs([{ name: "Services", path: "/services" }, { name: MOTION_GRAPHICS.name, path: PATH }])]} />
      {/* Skip the loader on repeat visits in this tab, before first paint. */}
      <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('mx-js');try{sessionStorage.getItem('mx-seen')&&document.documentElement.classList.add('mx-seen')}catch(e){}" }} />
      <div className="mx-loader" aria-hidden="true">
        <span className="mx-loader-label">Loading the motion</span>
        <span className="mx-loader-count" data-loader-count>000</span>
      </div>

      {/* 1. Hero + the signature: the real build, scrubbed by scroll */}
      <MotionStage />

      {/* 2. Statement, lit word by word */}
      <section aria-label="Why motion" className="mx-statement">
        <p className="wrap mx-words" data-words>
          {MANIFESTO.split(" ").map((w, i) => <span key={i}>{w} </span>)}
        </p>
      </section>

      {/* 3. What I build: hover rows with a floating preview */}
      <section aria-labelledby="build-title" className="mx-section">
        <div className="wrap">
          <h2 id="build-title" className="mx-h2">What I build</h2>
          <ul className="mx-rows" data-hover-list>
            {BUILDS.map((b, i) => (
              <li key={b.name} className="mx-row" data-preview={i} data-cursor="Look">
                <span className="mx-row-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="mx-row-name">{b.name}</span>
                <span className="mx-row-line">{b.line}</span>
                <span className="mx-row-media" aria-hidden="true"><Preview i={i} /></span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mx-preview" aria-hidden="true">
          {BUILDS.map((b, i) => <div key={b.name} className="mx-preview-item" data-preview-item={i}><Preview i={i} /></div>)}
        </div>
      </section>

      {/* 4. The rest of the build */}
      <section aria-labelledby="rest-title" className="mx-section mx-rest">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5" data-reveal>
            <h2 id="rest-title" className="mx-h2">Every section had its own motion.</h2>
            <ul className="mx-facts">
              <li>The patty scene is a canvas animation scrubbed by scroll, from 20 to 260°C.</li>
              <li>The menu is a pinned horizontal track with 3D tilt on every card.</li>
              <li>A reduced-motion version keeps it usable for everyone.</li>
            </ul>
          </div>
          <div className="mx-stills lg:col-span-7">
            <figure className="mx-still" data-parallax="-60" data-cursor="View">
              <Image src="/work/smoke-stack/patty.jpg" alt="SMOKE & STACK patty section with a seared patty and a 260°C counter" width={1120} height={700} sizes="(min-width: 1024px) 40vw, 90vw" />
            </figure>
            <figure className="mx-still mx-still--b" data-parallax="50" data-cursor="View">
              <Image src="/work/smoke-stack/menu.jpg" alt="SMOKE & STACK menu with burger cards on a horizontal track" width={1120} height={700} sizes="(min-width: 1024px) 40vw, 90vw" />
            </figure>
          </div>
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
      <section id="quote" data-final-cta aria-labelledby="quote-title" className="mx-section mx-cta">
        <div className="wrap">
          <h2 id="quote-title" className="mx-fill" data-fill>
            <span className="mx-fill-base">Let&apos;s make it move.</span>
            <span className="mx-fill-clip" aria-hidden="true"><span className="mx-fill-top">Let&apos;s make it move.</span></span>
          </h2>
          <div className="mt-12 grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="mx-lede">Tell me what you want to animate. I reply personally with a quote.</p>
              <a href="#quote-form" className="mx-orb" data-magnetic-orb data-cta="get_quote" data-loc="mg_cta_orb" data-cursor="Go">
                <span>Get a Quote</span>
                <SendIcon />
              </a>
            </div>
            <div id="quote-form" className="scroll-mt-28 lg:col-span-7">
              <div className="mx-form">
                <LeadForm dark loc="mg_quote_form" service={MOTION_GRAPHICS.name} submitLabel="Get a Quote" />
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
