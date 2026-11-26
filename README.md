# umeriftikhar.online v2

Next.js 15 (App Router) + Tailwind 4 + GSAP/Lenis. All 24 live URLs and the 2 blog category pages are preserved with identical titles and meta descriptions.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Environment (.env.local)
| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_BOOKING_URL` | Cal.com / Calendly link. Every "Book a Free Strategy Call" button uses it. Falls back to `/contact`. |
| `LEAD_WEBHOOK_URL` | n8n / Make / Zapier webhook that receives form leads (JSON). Without it, forms offer a prefilled WhatsApp/email send instead. |
| `NEXT_PUBLIC_GTM_STRATEGY` | Empty = GTM loads after page load (faster). `afterInteractive` = load immediately, like the old site. |

GTM container `GTM-59B86S87` is kept. New dataLayer events: `cta_click` (cta_type, cta_location), `generate_lead`, `lead_form_fallback`.

## Where to edit
- `lib/site.ts`: contact details, services, case-study cards, stats, metrics (`metric: null` shows an `[ADD METRIC]` tag), testimonials (the section renders once the array has entries), homepage FAQ, AI-quotable summary.
- `content/*.json`: long-form copy for service pages, case studies, about, contact and the ROAS page, migrated from the live site.
- `lib/blog.ts`: blog post list and categories. Post bodies are in `content/blog_*.json`.
- `public/logos/`: client and platform logos. Add a headshot at `public/photos/umer.jpg` and swap the `[ADD HEADSHOT]` blocks in `app/page.tsx` and `app/about/page.tsx`.
- Search the code for `[ADD` and `[CONFIRM` to find every placeholder.

## SEO notes
- No page-level `loading.tsx` / Suspense fallback: the old site streamed its content after the footer, so the footer's H2 came before the H1.
- Motion never hides content in the server HTML. Reveals apply only after load, only below the fold, and are skipped under `prefers-reduced-motion`.
- JSON-LD: Person, ProfessionalService (with service catalog) and WebSite on every page; Service + FAQPage + BreadcrumbList on services; Article on case studies; BlogPosting (author: Umer Iftikhar) on posts; WebApplication + FAQPage on the calculator.
- `public/llms.txt` and `app/sitemap.ts` / `app/robots.ts` are included. No redirects are needed; add any future 301s in `next.config.ts`.

## Launch checklist
1. Fill the placeholders: booking link, case-study metrics, the 8x ROAS client/period, price line, call length, minimum budget, headshot, three missing client logos.
2. Set `LEAD_WEBHOOK_URL` and send a test lead end to end. Confirm it arrives.
3. In GTM Preview, confirm the pageview, `cta_click` and `generate_lead` fire. Mark `generate_lead` as a conversion in GA4 and in your ad platforms.
4. Deploy to a staging URL. Crawl it (Screaming Frog) and diff titles, metas, H1s and canonicals against `crawl/seo-baseline.csv`.
5. Run PageSpeed Insights on staging (Hostinger's bot check blocks local Lighthouse on the live domain).
6. Go live, resubmit the sitemap in Search Console, and use URL Inspection on the homepage plus 2–3 service pages.
7. Watch Search Console coverage and rankings for 2–4 weeks.
