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
      <section className="pb-16">
        <div data-stagger className="wrap grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {rows.map((r) => {
            const svc = SERVICES.find((s) => s.name === r.h2[0])!;
            const list = r.items.find((x) => x.type === "list");
            return (
              <Link key={svc.slug} href={`/services/${svc.slug}`} className="card group flex flex-col p-5">
                <Vignette kind={svc.vignette} />
                <div className="mt-4 flex items-start justify-between gap-3">
                  <h2 className="text-xl font-semibold tracking-tight transition-colors group-hover:text-brand-ink">{svc.name}</h2>
                  <ArrowUpRight className="mt-1 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
                </div>
                <p className="mt-2 text-[0.93rem] text-ink-2">{r.intro[0]}</p>
                <ul className="mt-4 space-y-1.5">
                  {list?.type === "list" && list.data.map((l) => <li key={l} className="flex gap-2 text-sm text-ink-2"><Check className="mt-0.5 shrink-0 text-brand" />{l}</li>)}
                </ul>
              </Link>
            );
          })}
        </div>
        <div className="wrap mt-4" data-reveal><MotionServiceCard wide /></div>
      </section>
      {bottleneck && (
        <section className="bg-paper-2/70 py-14 md:py-16">
          <div className="wrap max-w-3xl text-center" data-reveal>
            <span className="eyebrow">{bottleneck.eyebrow}</span>
            <h2 className="h-sec mt-4">{bottleneck.h2.join(" ")}</h2>
            <p className="lede mx-auto mt-6 max-w-2xl">{bottleneck.intro[0]}</p>
          </div>
        </section>
      )}
      <CtaBand loc="services_index" title={closing?.h2.join(" ")} intro={closing?.intro[0]} />
    </>
  );
}
