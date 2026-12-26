import { SITE, SERVICES, AEO_SUMMARY } from "./site";

const id = (frag: string) => `${SITE.url}/#${frag}`;

export function personSchema() {
  return {
    "@type": "Person",
    "@id": id("person"),
    name: SITE.name,
    jobTitle: SITE.role,
    description: AEO_SUMMARY,
    url: SITE.url,
    email: `mailto:${SITE.email}`,
    telephone: SITE.phoneE164,
    address: { "@type": "PostalAddress", addressLocality: SITE.location.city, addressCountry: SITE.location.countryCode },
    sameAs: Object.values(SITE.socials),
    knowsAbout: ["Meta Ads", "Google Ads", "Search Engine Optimization", "Answer Engine Optimization", "Shopify", "Next.js", "WordPress", "Google Analytics 4", "Google Tag Manager", "Conversion Rate Optimization", "Marketing Automation"],
  };
}

export function businessSchema() {
  return {
    "@type": "ProfessionalService",
    "@id": id("business"),
    name: SITE.name,
    description: AEO_SUMMARY,
    url: SITE.url,
    email: SITE.email,
    telephone: SITE.phoneE164,
    founder: { "@id": id("person") },
    sameAs: Object.values(SITE.socials),
    areaServed: ["PK", "Worldwide"],
    address: { "@type": "PostalAddress", addressLocality: SITE.location.city, addressCountry: SITE.location.countryCode },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: SERVICES.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, url: `${SITE.url}/services/${s.slug}`, description: s.short, provider: { "@id": id("person") } },
      })),
    },
  };
}

export function websiteSchema() {
  return { "@type": "WebSite", "@id": id("website"), url: SITE.url, name: SITE.name, publisher: { "@id": id("person") }, inLanguage: "en" };
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE.url}${it.path}`,
    })),
  };
}

export function faqSchema(qa: { q: string; a: string | string[] }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: qa.map((x) => ({
      "@type": "Question",
      name: x.q,
      acceptedAnswer: { "@type": "Answer", text: (Array.isArray(x.a) ? x.a.join(" ") : x.a).replace(/\s*\[(ADD|CONFIRM)[^\]]*\]\s*/g, " ").trim() },
    })),
  };
}

export function serviceSchema(name: string, description: string, path: string) {
  return {
    "@type": "Service",
    name,
    description,
    url: `${SITE.url}${path}`,
    provider: { "@id": id("person") },
    areaServed: ["PK", "Worldwide"],
    serviceType: name,
  };
}

export function JsonLd({ data }: { data: object | object[] }) {
  const graph = { "@context": "https://schema.org", "@graph": Array.isArray(data) ? data : [data] };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }} />;
}
