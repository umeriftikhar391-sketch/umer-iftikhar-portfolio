import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import Sections from "@/components/Sections";
import CtaBand from "@/components/CtaBand";
import { ArrowUpRight } from "@/components/ui";
import { getPage, isClosingCta, h2Text, type QA } from "@/lib/content";
import { SERVICES } from "@/lib/site";
import { JsonLd, breadcrumbs, faqSchema, serviceSchema } from "@/lib/schema";

export const dynamicParams = false;
export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getPage(`services_${slug}`);
  return { title: p.title, description: p.description, alternates: { canonical: `/services/${slug}` }, openGraph: { title: p.title, description: p.description, url: `/services/${slug}` } };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const svc = SERVICES.find((s) => s.slug === slug);
  if (!svc) notFound();
  const page = getPage(`services_${slug}`);
  const closing = page.sections.find(isClosingCta);
  const body = page.sections.filter((s) => s !== closing);
  const faqs: QA[] = body.flatMap((s) => s.items.flatMap((i) => (i.type === "faq" ? i.data : [])));

  return (
    <>
      <JsonLd
        data={[
          serviceSchema(svc.name, page.description, `/services/${slug}`),
          breadcrumbs([{ name: "Services", path: "/services" }, { name: svc.name, path: `/services/${slug}` }]),
          ...(faqs.length ? [faqSchema(faqs)] : []),
        ]}
      />
      <PageHero
        hero={page.hero}
        crumbs={[{ name: "Services", path: "/services" }, { name: svc.name }]}
        secondary={<Link href="/case-studies" className="btn btn-sm px-2 text-ink-2 hover:text-ink">See case studies <ArrowUpRight /></Link>}
      />
      <Sections sections={body} />
      <CtaBand loc={`service_${slug}`} title={closing ? h2Text(closing.h2) : undefined} intro={closing?.intro[0]} />
    </>
  );
}
