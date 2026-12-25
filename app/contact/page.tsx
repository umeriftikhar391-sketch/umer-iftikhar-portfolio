import type { Metadata } from "next";
import Signal from "@/components/Signal";
import LeadForm from "@/components/LeadForm";
import { Faq } from "@/components/Sections";
import { BookButton, Breadcrumbs, Mark, Roundel, WhatsAppButton } from "@/components/ui";
import { getPage } from "@/lib/content";
import { SITE } from "@/lib/site";
import { JsonLd, breadcrumbs, faqSchema } from "@/lib/schema";

const page = getPage("contact");
export const metadata: Metadata = { title: page.title, description: page.description, alternates: { canonical: "/contact" } };

export default function Contact() {
  const faqSec = page.sections.find((s) => s.items.some((i) => i.type === "faq"));
  const faqs = faqSec?.items.flatMap((i) => (i.type === "faq" ? i.data : [])) ?? [];
  const details = [
    ["WhatsApp", SITE.phoneDisplay, SITE.whatsapp],
    ["Email", SITE.email, `mailto:${SITE.email}`],
    ["Based in", "Pakistan · Working worldwide", null],
    ["Response", "I personally review every enquiry", null],
  ] as const;
  return (
    <>
      <JsonLd data={[breadcrumbs([{ name: "Contact", path: "/contact" }]), ...(faqs.length ? [faqSchema(faqs)] : [])]} />
      <section className="band-dark relative isolate overflow-hidden pb-20 pt-32 md:pt-40">
        <Signal scene="stream" density={0.55} />
        <div className="wrap relative grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Breadcrumbs items={[{ name: "Contact" }]} />
            <span className="eyebrow">{page.hero.eyebrow}</span>
            <h1 className="mt-4 text-[clamp(2.8rem,6.4vw,5.8rem)] font-semibold leading-none tracking-[-0.055em]">
              {page.hero.h1[0]} <Mark>{page.hero.h1[1]}</Mark>
            </h1>
            <p className="lede mt-7 max-w-xl">{page.hero.intro[0]}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {SITE.booking.startsWith("http")
                ? <BookButton loc="contact_hero" />
                : <a href="#project-form" className="btn btn-primary" data-cta="contact_form" data-loc="contact_hero">Send project details <Roundel /></a>}
              <WhatsAppButton loc="contact_hero" className="btn-ghost-light" />
            </div>
            <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-paper/15 ring-1 ring-paper/15 sm:grid-cols-2">
              {details.map(([k, v, href]) => (
                <div key={k} className="bg-ink p-5">
                  <dt className="label">{k}</dt>
                  <dd className="mt-1.5 font-medium">{href ? <a className="underline-offset-4 hover:underline" href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>{v}</a> : v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="lg:col-span-6">
            <div id="project-form" className="card scroll-mt-24 p-6 sm:p-8">
              <p className="mb-6 text-xl font-semibold tracking-tight">Tell me about your project</p>
              <LeadForm full loc="contact_page" />
            </div>
          </div>
        </div>
      </section>
      {faqSec && (
        <section className="bg-paper-2/70 py-20 md:py-28">
          <div className="wrap grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="eyebrow">{faqSec.eyebrow}</span>
              <h2 className="h-sec mt-4">{faqSec.h2.join(" ")}</h2>
            </div>
            <div className="lg:col-span-8"><Faq items={faqs} /></div>
          </div>
        </section>
      )}
    </>
  );
}
