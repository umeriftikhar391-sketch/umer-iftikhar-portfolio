import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Sections from "@/components/Sections";
import CtaBand from "@/components/CtaBand";
import { getPage, isClosingCta } from "@/lib/content";
import { AEO_SUMMARY, SITE, STATS } from "@/lib/site";
import { JsonLd, breadcrumbs } from "@/lib/schema";

const page = getPage("about");
export const metadata: Metadata = { title: page.title, description: page.description, alternates: { canonical: "/about" } };

export default function About() {
  const closing = page.sections.find(isClosingCta);
  const body = page.sections.filter((s) => s !== closing);
  const aside = (
    <div className="space-y-4">
      <ul className="grid grid-cols-2 gap-3">
        {STATS.map((s) => (
          <li key={s.label} className="card p-4">
            <p className="text-3xl font-bold tracking-[-0.04em]">{s.value.toLocaleString("en-US")}<span className="text-brand">{s.suffix}</span></p>
            <p className="mt-1 text-sm text-muted">{s.label}</p>
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <>
      <JsonLd data={[{ "@type": "ProfilePage", url: `${SITE.url}/about`, mainEntity: { "@id": `${SITE.url}/#person` } }, breadcrumbs([{ name: "About", path: "/about" }])]} />
      <PageHero hero={{ ...page.hero, intro: [page.hero.intro[0], AEO_SUMMARY] }} crumbs={[{ name: "About" }]} aside={aside} />
      <Sections sections={body} />
      <CtaBand loc="about" title={closing?.h2.join(" ")} intro={closing?.intro[0]} />
    </>
  );
}
