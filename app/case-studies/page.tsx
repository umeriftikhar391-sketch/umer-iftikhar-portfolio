import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import WorkCard from "@/components/WorkCard";
import CtaBand from "@/components/CtaBand";
import { getPage } from "@/lib/content";
import { WORK } from "@/lib/site";
import { JsonLd, breadcrumbs } from "@/lib/schema";

const page = getPage("case-studies");
export const metadata: Metadata = { title: page.title, description: page.description, alternates: { canonical: "/case-studies" } };

export default function CaseStudies() {
  const closing = page.sections[page.sections.length - 1];
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Case Studies", path: "/case-studies" }])} />
      <PageHero hero={{ ...page.hero, intro: page.hero.intro.slice(0, 1), bullets: [] }} crumbs={[{ name: "Case Studies" }]} />
      <section className="pb-16 md:pb-20">
        <div data-stagger className="wrap grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WORK.map((w, i) => (
            <WorkCard key={w.slug} w={w} i={i} total={WORK.length} />
          ))}
        </div>
      </section>
      <CtaBand loc="case_index" title={closing.h2.join(" ")} intro={closing.intro[0]} />
    </>
  );
}
