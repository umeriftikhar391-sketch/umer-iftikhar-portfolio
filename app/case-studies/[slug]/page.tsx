import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import Sections from "@/components/Sections";
import CtaBand from "@/components/CtaBand";
import { ArrowUpRight } from "@/components/ui";
import { getPage, isClosingCta, h2Text } from "@/lib/content";
import { SITE, WORK } from "@/lib/site";
import { JsonLd, breadcrumbs } from "@/lib/schema";

export const dynamicParams = false;
export function generateStaticParams() {
  return WORK.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getPage(`case-studies_${slug}`);
  return { title: p.title, description: p.description, alternates: { canonical: `/case-studies/${slug}` }, openGraph: { type: "article", title: p.title, description: p.description, url: `/case-studies/${slug}` } };
}

const KNOWN = ["Meta Ads", "Google Ads", "SEO", "Analytics & Tracking", "Email Marketing", "Shopify Development", "Shopify", "Website Development", "WordPress", "Conversion Optimization", "Ecommerce Development", "Lead Generation", "Local Marketing", "Ecommerce"];
function splitServices(s: string) {
  const out: string[] = [];
  let rest = s;
  while (rest.length) {
    const hit = KNOWN.find((k) => rest.startsWith(k));
    if (!hit) { out.push(rest); break; }
    out.push(hit);
    rest = rest.slice(hit.length);
  }
  return out;
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const idx = WORK.findIndex((w) => w.slug === slug);
  if (idx < 0) notFound();
  const w = WORK[idx];
  const next = WORK[(idx + 1) % WORK.length];
  const page = getPage(`case-studies_${slug}`);
  const closing = page.sections.find(isClosingCta);
  const body = page.sections.filter((s) => s !== closing);
  const defs = body.flatMap((s) => s.items.flatMap((i) => (i.type === "defs" ? i.data : [])));
  const meta = Object.fromEntries(defs.map((d) => [d.term, d.desc.join(" ")]));
  // Overview defs are shown in the hero card, so drop them from the body.
  const bodyClean = body.map((s) => ({ ...s, items: s.items
    .filter((i) => !(i.type === "defs" && i.data.some((d) => d.term === "Industry")))
    // Leftover "Next case study" labels from the old page; the real link is below.
    .map((i) => (i.type === "cards" ? { ...i, data: i.data.map((c) => ({ ...c, links: undefined })) } : i)) }));

  const aside = (
    <div className="card overflow-hidden" data-tilt>
      <div className={`relative grid place-items-center overflow-hidden ${w.shot ? "aspect-[16/9]" : "aspect-[4/3]"}`} style={{ background: w.tint }}>
        {w.shot ? (
          <Image src={w.shot} alt={`${w.name} website homepage`} fill priority sizes="(max-width: 1024px) 100vw, 540px" className="object-cover object-top" />
        ) : w.logo ? (
          <Image src={w.logo.src} alt={`${w.name} logo`} width={w.logo.w} height={w.logo.h} priority className="h-[45%] w-auto object-contain" />
        ) : (
          <span className="px-8 text-center text-4xl font-display font-semibold tracking-[-0.045em] text-ink/80">{w.name}</span>
        )}
      </div>
      <dl className="grid grid-cols-2 gap-5 p-6">
        {meta.Industry && <div><dt className="label">Industry</dt><dd className="mt-1 font-medium">{meta.Industry}</dd></div>}
        {meta.Focus && <div><dt className="label">Focus</dt><dd className="mt-1 font-medium">{meta.Focus}</dd></div>}
        {meta.Services && (
          <div className="col-span-2">
            <dt className="label">Services</dt>
            <dd className="mt-2 flex flex-wrap gap-1.5">{splitServices(meta.Services).map((s) => <span key={s} className="chip">{s}</span>)}</dd>
          </div>
        )}
        {w.metric && (
          <div className="col-span-2 border-t border-line pt-4">
            <dt className="label">Result</dt>
            <dd className="mt-2"><span className="result-badge text-base">{w.metric}</span></dd>
          </div>
        )}
      </dl>
    </div>
  );

  return (
    <>
      <JsonLd
        data={[
          {
            "@type": "Article",
            headline: page.title,
            description: page.description,
            url: `${SITE.url}/case-studies/${slug}`,
            author: { "@id": `${SITE.url}/#person` },
            publisher: { "@id": `${SITE.url}/#person` },
            about: w.name,
          },
          breadcrumbs([{ name: "Case Studies", path: "/case-studies" }, { name: w.name, path: `/case-studies/${slug}` }]),
        ]}
      />
      <PageHero hero={page.hero} crumbs={[{ name: "Case Studies", path: "/case-studies" }, { name: w.name }]} aside={aside} />
      <Sections sections={bodyClean} />
      <section className="border-t border-line py-10">
        <div className="wrap flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <Link href="/case-studies" className="label hover:text-ink">← All case studies</Link>
          <Link href={`/case-studies/${next.slug}`} className="group text-right">
            <span className="label block">Next case study</span>
            <span className="mt-1 inline-flex items-center gap-2 text-2xl font-semibold tracking-tight md:text-3xl">
              {next.name} <ArrowUpRight className="transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </section>
      <CtaBand loc={`case_${slug}`} title={closing ? h2Text(closing.h2) : undefined} intro={closing?.intro[0]} />
    </>
  );
}
