import { getPosts } from "@/lib/wordpress/api";
import { AEO_SUMMARY, MOTION_GRAPHICS, SERVICES, SITE, WORK } from "@/lib/site";

export const dynamic = "force-dynamic";

const link = (name: string, path: string, note?: string) => `- [${name.replace(/[[\]]/g, "")}](${SITE.url}${path})${note ? `: ${note}` : ""}`;

/** Site summary for AI tools. Articles come live from WordPress, so new posts appear without a deploy. */
export async function GET() {
  const parts = [
    `# ${SITE.name}`,
    `> ${AEO_SUMMARY}`,
    `Contact: ${SITE.email} · WhatsApp ${SITE.phoneDisplay} · ${SITE.url}/contact`,
    ["## Services", ...SERVICES.map((s) => link(s.name, `/services/${s.slug}`, s.short)), link(MOTION_GRAPHICS.name, MOTION_GRAPHICS.path)].join("\n"),
    ["## Case studies", ...WORK.map((w) => link(w.name, `/case-studies/${w.slug}`, w.line))].join("\n"),
    `## Tools\n${link("Free ROAS Calculator & Break-Even ROAS", "/tools/roas-calculator")}`,
  ];
  try {
    const { posts } = await getPosts({ perPage: 100 });
    if (posts.length) parts.push(["## Articles", ...posts.map((p) => link(p.title, `/blog/${p.slug}`, p.excerpt))].join("\n"));
  } catch {
    console.error("llms.txt: WordPress request failed; serving the summary without articles.");
  }
  return new Response(`${parts.join("\n\n")}\n`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
