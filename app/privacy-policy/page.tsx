import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui";
import { SITE } from "@/lib/site";
import { JsonLd, breadcrumbs } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Privacy Policy | Umer Iftikhar",
  description: "What information Umer Iftikhar collects through this website and Meta lead forms, how it is used, who it is shared with, and how to have it deleted.",
  alternates: { canonical: "/privacy-policy" },
};

const SECTIONS: { h: string; p?: string[]; li?: string[] }[] = [
  {
    h: "Information I collect",
    li: [
      "Details you submit in a form on this website or in a Facebook or Instagram lead form: your name, email address, phone number, company, store link, and your answers about your project.",
      "Messages you send me by email, WhatsApp or social media.",
      "Usage data collected through cookies and similar tools, such as the pages you visit, your device and browser, your approximate location, and the ad or link that brought you here.",
    ],
  },
  {
    h: "How I use it",
    li: [
      "To reply to your enquiry, review your store or website, and prepare a quote.",
      "To deliver the service you hire me for.",
      "To measure and improve my website and advertising.",
    ],
    p: ["I do not sell your information."],
  },
  {
    h: "Meta lead forms and advertising",
    p: [
      "If you submit a lead form on Facebook or Instagram, Meta sends me your answers, and I keep them in a private spreadsheet so I can follow up with you.",
      "I may tell Meta how an enquiry progressed, for example whether it was qualified or became a project. This is sent through Meta's Conversions API with the lead's reference number, and sometimes your email or phone number in hashed form. It helps Meta show my ads to more relevant people. Meta handles this data under its own privacy policy.",
    ],
  },
  {
    h: "Who else handles your information",
    p: ["I use service providers to run my business, including Meta, Google and my website hosting provider. They process information on my behalf or under their own terms, and may store it outside your country. I may also disclose information if the law requires it."],
  },
  {
    h: "Cookies",
    p: ["This website uses cookies and tags for analytics and advertising. You can block or delete cookies in your browser settings, and manage ad preferences in your Facebook, Instagram and Google accounts."],
  },
  {
    h: "How long I keep it",
    p: ["I keep enquiry details for as long as I need them to respond, provide the service, and meet legal or accounting duties. You can ask me to delete them sooner."],
  },
  {
    h: "Your choices",
    p: ["You can ask me to show you, correct or delete the information I hold about you, or to stop contacting you. Email me and I will act on your request."],
  },
  {
    h: "Children",
    p: ["My services are for businesses. I do not knowingly collect information from anyone under 18."],
  },
  {
    h: "Changes to this policy",
    p: ["If I change this policy, I will post the new version on this page and update the date at the top."],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd data={[breadcrumbs([{ name: "Privacy Policy", path: "/privacy-policy" }])]} />
      <section className="band-dark pb-16 pt-32 md:pt-40">
        <div className="wrap">
          <Breadcrumbs items={[{ name: "Privacy Policy" }]} />
          <h1 className="mt-4 text-[clamp(2.6rem,6vw,5.4rem)] font-semibold leading-[1.04] tracking-[-0.05em]">Privacy Policy</h1>
          <p className="lede mt-7 max-w-3xl">This policy explains what I, {SITE.name}, collect when you use {SITE.url.replace("https://", "")} or fill in one of my lead forms, and what I do with it.</p>
          <p className="mt-4 text-paper/70">Last updated: 27 December 2026</p>
        </div>
      </section>
      <div className="wrap max-w-3xl space-y-10 py-16">
        {SECTIONS.map((s) => (
          <section key={s.h}>
            <h2 className="text-2xl font-semibold tracking-tight">{s.h}</h2>
            {s.li && <ul className="mt-4 list-disc space-y-2 pl-5 leading-7">{s.li.map((x) => <li key={x}>{x}</li>)}</ul>}
            {s.p?.map((x) => <p key={x} className="mt-4 leading-7">{x}</p>)}
          </section>
        ))}
        <section>
          <h2 className="text-2xl font-semibold tracking-tight">Contact</h2>
          <p className="mt-4 leading-7">{SITE.name}, {SITE.location.city}, {SITE.location.country}. Email: <a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
        </section>
      </div>
    </>
  );
}
