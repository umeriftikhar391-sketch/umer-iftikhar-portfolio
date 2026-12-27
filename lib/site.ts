// Single source of truth for contact details, navigation, services, work and stats.
// Edit numbers here. Only real, verified results; anything without data is simply not shown.

export const SITE = {
  url: "https://umeriftikhar.online",
  name: "Umer Iftikhar",
  role: "Performance Marketing Specialist & Web Developer",
  email: "umer.iftikhar391@gmail.com",
  phoneDisplay: "+92 314 0209996",
  phoneE164: "+923140209996",
  whatsapp:
    "https://wa.me/923140209996?text=" +
    encodeURIComponent("Hi Umer, I want to discuss a project."),
  // Set NEXT_PUBLIC_BOOKING_URL (Cal.com / Calendly) to send the CTA straight to a calendar.
  booking: process.env.NEXT_PUBLIC_BOOKING_URL || "/contact",
  cta: "Book a Free Strategy Call",
  location: { city: "Karachi", country: "Pakistan", countryCode: "PK" },
  available: true,
  socials: {
    linkedin: "https://www.linkedin.com/in/umer-iftikhar02/",
    instagram: "https://www.instagram.com/umer.iftikhardigi",
    facebook: "https://www.facebook.com/profile.php?id=61591126276980",
    github: "https://github.com/umeriftikhar391-sketch",
    behance: "https://www.behance.net/umeriftikhar391",
    dev: "https://dev.to/umer_iftikhar",
  },
};

/** The nav item that owns a path: the longest matching href wins, so /services/motion-graphics lights "Motion", not "Services". */
export function activeNav(pathname: string, items: { href: string }[]) {
  return items.filter((n) => pathname === n.href || pathname.startsWith(`${n.href}/`)).sort((a, b) => b.href.length - a.href.length)[0]?.href;
}

export const NAV = [
  { href: "/case-studies", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/services/motion-graphics", label: "Motion" },
  { href: "/tools/roas-calculator", label: "ROAS Calculator" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
];

// Standalone service landing pages (own route, not driven by migrated content).
export const MOTION_GRAPHICS = { slug: "motion-graphics", name: "Motion Graphics", path: "/services/motion-graphics" } as const;

export type Service = {
  slug: string;
  name: string;
  short: string; // homepage bento line, max 15 words
  tags: string[];
  vignette: "meta" | "google" | "seo" | "web" | "shopify" | "analytics" | "cro" | "ai";
  logos?: string[];
};

export const SERVICES: Service[] = [
  { slug: "meta-ads", name: "Meta Ads", short: "Facebook and Instagram campaigns for sales and leads, tracked with Conversions API.", tags: ["Facebook", "Instagram", "CAPI"], vignette: "meta", logos: ["meta.svg"] },
  { slug: "google-ads", name: "Google Ads", short: "Search, Shopping and Performance Max that reach buyers already searching.", tags: ["Search", "Shopping", "PMax"], vignette: "google", logos: ["si-googleads.svg"] },
  { slug: "seo", name: "SEO", short: "Technical, on-page and local SEO, plus AEO so AI answers cite you.", tags: ["Technical", "Local", "AEO"], vignette: "seo", logos: ["si-googlesearchconsole.svg", "openai.svg", "gemini.svg"] },
  { slug: "web-development", name: "Website Development", short: "Fast Next.js and WordPress sites and landing pages built to convert.", tags: ["Next.js", "WordPress", "Landing pages"], vignette: "web", logos: ["nextjs_icon_dark.svg", "wordpress.svg"] },
  { slug: "shopify-development", name: "Shopify Development", short: "Store builds and WordPress-to-Shopify migrations that keep your rankings.", tags: ["Builds", "Migrations"], vignette: "shopify", logos: ["shopify.svg"] },
  { slug: "analytics-tracking", name: "Analytics & Tracking", short: "GA4, GTM and Conversions API, so every lead and sale is counted.", tags: ["GA4", "GTM", "CAPI"], vignette: "analytics", logos: ["google-analytics.svg", "si-googletagmanager.svg"] },
  { slug: "conversion-optimization", name: "Conversion Optimization", short: "Find where visitors drop off, fix it, test the fix.", tags: ["CRO", "A/B tests"], vignette: "cro" },
  { slug: "ai-automation", name: "AI Automation", short: "Lead routing, follow-ups and reports running on n8n, Make or Zapier.", tags: ["n8n", "Make", "Zapier"], vignette: "ai", logos: ["n8n.svg", "si-make.svg", "si-zapier.svg"] },
];

export type Work = {
  slug: string;
  name: string;
  sector: string;
  role: string[];
  line: string; // one-line outcome, max 15 words
  metric: string | null; // real result only; null = nothing shown
  logo?: { src: string; w: number; h: number };
  tint: string;
  shot?: string; // real screenshot of the client's live site (public/work/clients), captured Dec 2026
};

export const WORK: Work[] = [
  { slug: "gul-khan", name: "Gul Khan Truck Art Corporate", sector: "Corporate gifting · B2B", role: ["Meta Ads", "Google Ads", "SEO", "Email"], line: "A B2B lead engine for a heritage brand's corporate gifting arm.", metric: null, logo: { src: "/logos/clients/gulkhan.webp", w: 225, h: 172 }, tint: "#F3D9A4", shot: "/work/clients/gul-khan.jpg" },
  { slug: "gulkhan-pk", name: "GulKhan.pk", sector: "Truck art ecommerce", role: ["Shopify migration", "SEO"], line: "WordPress to Shopify, with search rankings kept through the move.", metric: null, tint: "#CFE3F2", shot: "/work/clients/gulkhan-pk.jpg" },
  { slug: "petsinn", name: "PetsInn", sector: "Pet food & supplies", role: ["Shopify", "Meta Ads", "SEO"], line: "Shopify store, Meta Ads and SEO built as one system for a pet brand.", metric: "8x+ ROAS", logo: { src: "/logos/clients/petsinn.webp", w: 264, h: 240 }, tint: "#F6D3D1" },
  { slug: "building-block", name: "Building Block Junior & High", sector: "Education · Lead gen", role: ["Meta Ads", "Lead forms"], line: "Admission enquiries from parents in the school's catchment area.", metric: null, tint: "#DCE8D2" },
  { slug: "khatkaar", name: "Khatkaar", sector: "Urdu calligraphy", role: ["Shopify", "Meta Ads"], line: "A niche calligraphy brand selling online to buyers nationwide.", metric: null, tint: "#E8DDF0" },
  { slug: "sputnik", name: "Sputnik", sector: "Footwear", role: ["Shopify"], line: "A mobile-first Shopify store for a footwear brand founded in 1967.", metric: null, logo: { src: "/logos/clients/sputnik-green.webp", w: 601, h: 240 }, tint: "#D6EFD6", shot: "/work/clients/sputnik.jpg" },
  { slug: "decordreams", name: "Decordreams", sector: "Furniture & interior", role: ["WordPress", "Meta Ads"], line: "A WordPress site and ads bringing furniture buyers to the brand.", metric: null, tint: "#EFE3D3" },
];

// Marquee: real logos where we have them; text wordmarks for the rest (send logos to replace).
export const CLIENT_MARKS: { name: string; logo?: { src: string; w: number; h: number } }[] = [
  { name: "Gul Khan Truck Art", logo: { src: "/logos/clients/gulkhan.webp", w: 225, h: 172 } },
  { name: "PetsInn", logo: { src: "/logos/clients/petsinn.webp", w: 264, h: 240 } },
  { name: "Sputnik Footwear", logo: { src: "/logos/clients/sputnik.svg", w: 206, h: 82 } },
  { name: "Building Block" },
  { name: "Khatkaar" },
  { name: "Decordreams" },
  { name: "GulKhan.pk" },
];

export const STATS = [
  { value: 5, suffix: "+", label: "Years running ads and building sites" },
  { value: 25, suffix: "+", label: "Projects delivered" },
  { value: 3000, suffix: "+", label: "Leads generated" },
  { value: 8, suffix: "x+", label: "ROAS for PetsInn" },
];

// Testimonials render only when this array has entries. Add real, permitted quotes only.
export const TESTIMONIALS: { quote: string; name: string; role: string; company: string; photo?: string }[] = [];

export const HOME_FAQ = [
  { q: "Do you work with businesses outside Pakistan?", a: "Yes. I work with clients in Pakistan and internationally. Everything is handled remotely over calls, WhatsApp and email." },
  { q: "Do you take one-off projects or ongoing work?", a: "Both. Websites, Shopify builds, tracking setups and audits are usually one-off projects. Ad management, SEO and CRO work best as ongoing engagements." },
  { q: "What happens on the strategy call?", a: "We look at your ads, site, tracking and goals. You leave with honest recommendations on where the biggest opportunities are, whether we work together or not." },
  { q: "How much does it cost?", a: "Every project is quoted after the call, once the scope is clear. Ad budgets are paid directly to Meta or Google from your own account; my management fee is separate." },
  { q: "Do I keep my ad accounts and data?", a: "Yes. You own your ad accounts, analytics, data and assets. I work inside them with partner access." },
];

export const AEO_SUMMARY =
  "Umer Iftikhar is a performance marketing specialist and web developer based in Karachi, Pakistan. He runs Meta Ads, Google Ads and SEO, and builds the Next.js, WordPress and Shopify sites and GA4 tracking behind them, for local and international brands. Across 5+ years he has delivered 25+ projects, generated 3,000+ leads and reached 8x+ ROAS for the pet brand PetsInn.";
