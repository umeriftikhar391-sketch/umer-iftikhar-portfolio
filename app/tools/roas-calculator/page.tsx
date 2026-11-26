import type { Metadata } from "next";
import Sections from "@/components/Sections";
import CtaBand from "@/components/CtaBand";
import RoasCalculator from "@/components/RoasCalculator";
import { Breadcrumbs, Check } from "@/components/ui";
import { getPage } from "@/lib/content";
import { SITE } from "@/lib/site";
import { JsonLd, breadcrumbs, faqSchema } from "@/lib/schema";

const page = getPage("tools_roas-calculator");
export const metadata: Metadata = { title: page.title, description: page.description, alternates: { canonical: "/tools/roas-calculator" } };

export default function RoasPage() {
  const last = page.sections[page.sections.length - 1];
  const body = page.sections.slice(0, -1);
  const faqs = body.flatMap((s) => s.items.flatMap((i) => (i.type === "faq" ? i.data : [])));
  const bullets = page.hero.bullets.slice(0, 3); // the rest were form validation messages
  return (
    <>
      <JsonLd
        data={[
          { "@type": "WebApplication", name: "Free ROAS Calculator & Ad Budget Planner", url: `${SITE.url}/tools/roas-calculator`, applicationCategory: "BusinessApplication", operatingSystem: "Any", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, creator: { "@id": `${SITE.url}/#person` } },
          breadcrumbs([{ name: "ROAS Calculator", path: "/tools/roas-calculator" }]),
          faqSchema(faqs),
        ]}
      />
      <section className="pb-16 pt-32 md:pt-44">
        <div className="wrap">
          <Breadcrumbs items={[{ name: "Tools" }, { name: "ROAS Calculator" }]} />
          <span className="eyebrow">{page.hero.eyebrow}</span>
          <h1 className="mt-4 max-w-5xl text-[clamp(2.6rem,6.4vw,5.4rem)] font-bold leading-[0.95] tracking-[-0.045em]">
            {page.hero.h1[0]} <span className="text-muted">{page.hero.h1.slice(1).join(" ")}</span>
          </h1>
          <div className="mt-7 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">{page.hero.intro.map((p, i) => <p key={i} className={i ? "mt-3 text-ink-2" : "lede"}>{p}</p>)}</div>
            <ul className="space-y-2 lg:col-span-5">{bullets.map((b) => <li key={b} className="flex gap-2.5 text-ink-2"><Check className="mt-0.5 shrink-0 text-brand" />{b}</li>)}</ul>
          </div>
          <div className="mt-12"><RoasCalculator /></div>
        </div>
      </section>
      <Sections sections={body} />
      <CtaBand loc="roas_page" title={last.h2.join(" ")} intro={last.intro[0]} />
    </>
  );
}
