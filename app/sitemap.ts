import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { getSitemapPosts } from "@/lib/wordpress/api";
import { MOTION_GRAPHICS, SERVICES, SITE, WORK } from "@/lib/site";
import contentDates from "@/lib/content-dates.json";

// Same URL set as the previous site; blog posts come live from WordPress.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const paths = ["/", "/services", ...SERVICES.map((s) => `/services/${s.slug}`), MOTION_GRAPHICS.path, "/case-studies", ...WORK.map((w) => `/case-studies/${w.slug}`), "/about", "/contact", "/privacy-policy", "/tools/roas-calculator"];
  const existing = paths.map((p) => ({ url: `${SITE.url}${p === "/" ? "" : p}`, lastModified: (contentDates as Record<string, string>)[p] }));
  try {
    const posts = await getSitemapPosts();
    return [...existing, { url: `${SITE.url}/blog` }, ...posts.map((post) => ({ url: `${SITE.url}/blog/${post.slug}`, lastModified: post.modified || post.published || undefined }))];
  } catch {
    console.error("WordPress sitemap request failed; retaining portfolio entries.");
    return [...existing, { url: `${SITE.url}/blog` }];
  }
}
