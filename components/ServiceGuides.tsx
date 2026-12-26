import Carousel from "@/components/Carousel";
import PostCard from "@/components/blog/PostCard";
import { getPostsBySlugs } from "@/lib/wordpress/api";

// Guides that support each service page. Scheduled posts appear on their own once they are published.
const GUIDES: Record<string, string[]> = {
  seo: ["seo-packages-in-pakistan", "how-to-choose-seo-expert-in-karachi", "local-seo-karachi", "seo-audit"],
  "meta-ads": ["facebook-ads-cost-in-pakistan", "facebook-lead-ads-quality", "instagram-ads-cost-in-pakistan", "boost-post-or-ads-manager", "facebook-ads-clicks-but-no-leads"],
  "google-ads": ["google-ads-price-in-pakistan", "google-ads-vs-facebook-ads", "google-merchant-center-setup", "conversion-tracking-setup-before-running-ads"],
  "shopify-development": ["shopify-price-in-pakistan", "shopify-or-wordpress", "how-to-start-online-store-in-pakistan", "shopify-store-design"],
  "web-development": ["website-price-in-pakistan", "domain-and-hosting-price-in-pakistan", "website-redesign"],
  "analytics-tracking": ["meta-pixel-setup", "google-tag-manager", "ga4-reports-for-business-owners", "conversions-api", "conversion-tracking-setup-before-running-ads"],
  "conversion-optimization": ["conversion-rate-optimization", "landing-page-for-ads", "abandoned-cart-recovery"],
  "ai-automation": ["whatsapp-automation", "whatsapp-business-api", "what-is-ai-automation", "n8n-vs-zapier"],
};

export default async function ServiceGuides({ slug }: { slug: string }) {
  let posts: Awaited<ReturnType<typeof getPostsBySlugs>> = [];
  try { posts = await getPostsBySlugs(GUIDES[slug] ?? []); } catch { /* Guides are optional; the page works without WordPress. */ }
  if (!posts.length) return null;
  return (
    <section aria-labelledby="guides-heading" className="py-14 md:py-24">
      <div className="wrap">
        <h2 id="guides-heading" className="h-sec mb-8">Helpful guides</h2>
        <Carousel label="Helpful guides">{posts.map((p) => <PostCard key={p.id} post={p} heading="h3" />)}</Carousel>
      </div>
    </section>
  );
}
