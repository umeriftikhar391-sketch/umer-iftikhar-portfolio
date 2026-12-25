import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import Vignette from "@/components/Vignette";
import { ArrowUpRight, Check } from "@/components/ui";
import { getPage } from "@/lib/content";
import { SERVICES } from "@/lib/site";
import { JsonLd, breadcrumbs } from "@/lib/schema";
import MotionServiceCard from "@/components/motion/MotionServiceCard";

const page = getPage("services");
export const metadata: Metadata = { title: page.title, description: page.description, alternates: { canonical: "/services" } };

export default function Services() {
  const rows = page.sections.slice(0, 8);
  const bottleneck = page.sections[8];
  const closing = page.sections[9];
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Services", path: "/services" }])} />
      <PageHero hero={page.hero} crumbs={[{ name: "Services" }]} />
      <section className="py-14 md:py-24">
        <div data-stagger className="wrap grid gap-4 lg:grid-cols-2">
          {rows.map((r) => {
            const svc = SERVICES.find((s) => s.name === r.h2[0])!;
            const list = r.items.find((x) => x.type === "list");
            return (
              <Link key={svc.slug} href={`/services/${svc.slug}`} className="card svc-row group grid gap-1 p-3 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
                <Vignette kind={svc.vignette} />
                <div className="p-4 sm:px-5">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="text-2xl font-semibold leading-tight tracking-[-0.03em] transition-colors group-hover:text-brand-ink">{svc.name}</h2>
                  <ArrowUpRight className="mt-1 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
                </div>
                <p className="mt-2.5 leading-relaxed text-ink-2">{r.intro[0]}</p>
                <ul className="mt-4 space-y-2 border-t border-line pt-4">
                  {list?.type === "list" && list.data.map((l) => <li key={l} className="flex gap-2.5 text-[0.95rem] leading-snug text-ink-2"><Check className="mt-0.5 shrink-0 text-brand" />{l}</li>)}
                </ul>
                </div>
              </Link>
            );
          })}
          <div className="lg:col-span-2"><MotionServiceCard wide /></div>
        </div>
      </section>
      {bottleneck && (
        <section className="bg-paper-2/60 py-14 md:py-24">
          <div className="wrap grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12" data-reveal>
            <div className="lg:col-span-7">
              <span className="eyebrow">{bottleneck.eyebrow}</span>
              <h2 className="h-sec mt-4">{bottleneck.h2.join(" ")}</h2>
            </div>
            <p className="lede lg:col-span-5">{bottleneck.intro[0]}</p>
          </div>
        </section>
      )}
      <CtaBand loc="services_index" title={closing?.h2.join(" ")} intro={closing?.intro[0]} />
    </>
  );
}
