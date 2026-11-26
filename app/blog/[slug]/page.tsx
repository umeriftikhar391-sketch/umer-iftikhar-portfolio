import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import CtaBand from "@/components/CtaBand";
import PostCard from "@/components/blog/PostCard";
import Carousel from "@/components/Carousel";
import { BookButton, Breadcrumbs, WhatsAppButton } from "@/components/ui";
import { getPost, getPosts } from "@/lib/wordpress/api";
import { plainText } from "@/lib/wordpress/html";
import { authorName, fmtDate } from "@/lib/blog";
import { SERVICES, SITE } from "@/lib/site";
import { JsonLd, breadcrumbs } from "@/lib/schema";

type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  await connection();
  const post = await getPost((await params).slug);
  if (!post) return { title: "Article not found", robots: { index: false, follow: true } };
  const path = `/blog/${post.slug}`;
  const images = post.image ? [{ url: post.image.url, alt: post.image.alt, width: post.image.width, height: post.image.height }] : undefined;
  return {
    title: post.seo.title,
    description: post.seo.description,
    alternates: { canonical: path },
    authors: [{ name: authorName(post.author), url: `${SITE.url}/about` }],
    openGraph: { type: "article", url: path, title: post.seo.socialTitle, description: post.seo.socialDescription, images, publishedTime: post.published || undefined, modifiedTime: post.modified, authors: [authorName(post.author)] },
    twitter: { card: "summary_large_image", title: post.seo.socialTitle, description: post.seo.socialDescription, images },
  };
}

const KEYWORDS: Record<string, string[]> = {
  "meta-ads": ["meta", "facebook", "instagram"], "google-ads": ["google ads", "ppc", "shopping ads"],
  seo: ["seo", "search engine"], "web-development": ["website", "wordpress", "next.js"],
  "shopify-development": ["shopify", "ecommerce", "store"], "ai-automation": ["automation", "workflow", "ai "],
  "analytics-tracking": ["analytics", "ga4", "tracking"], "conversion-optimization": ["conversion", "cro", "landing page"],
};

export default async function Article({ params }: P) {
  await connection();
  const post = await getPost((await params).slug);
  if (!post) notFound();
  let related: Awaited<ReturnType<typeof getPosts>>["posts"] = [];
  try { related = (await getPosts({ category: post.categories[0]?.id, exclude: post.id, perPage: 3 })).posts; } catch { /* optional */ }
  const subject = `${post.title} ${post.categories.map((t) => t.name).join(" ")} ${post.tags.map((t) => t.name).join(" ")}`.toLowerCase();
  const relevant = SERVICES.filter((s) => KEYWORDS[s.slug].some((w) => subject.includes(w))).slice(0, 3);
  const path = `/blog/${post.slug}`;
  const author = authorName(post.author);
  return (
    <>
      <JsonLd
        data={[
          {
            "@type": "BlogPosting", "@id": `${SITE.url}${path}#article`, headline: post.title, description: post.seo.description,
            url: `${SITE.url}${path}`, mainEntityOfPage: `${SITE.url}${path}`, datePublished: post.published || undefined, dateModified: post.modified,
            author: author === SITE.name ? { "@id": `${SITE.url}/#person` } : { "@type": "Person", name: author },
            publisher: { "@id": `${SITE.url}/#person` }, image: post.image?.url, inLanguage: "en",
            articleSection: post.categories.map((t) => plainText(t.name)), keywords: post.tags.map((t) => plainText(t.name)).join(", ") || undefined,
          },
          breadcrumbs([{ name: "Blog", path: "/blog" }, { name: post.title, path }]),
        ]}
      />
      <div className="wrap grid gap-12 pb-16 pt-28 md:pt-36 lg:grid-cols-12">
        <article className="lg:col-span-8">
          <Breadcrumbs items={[{ name: "Blog", path: "/blog" }, ...(post.categories[0] ? [{ name: plainText(post.categories[0].name), path: `/blog/category/${post.categories[0].slug}` }] : []), { name: post.title }]} />
          <h1 className="text-balance text-[clamp(2.1rem,5vw,3.5rem)] font-bold leading-[1.03] tracking-[-0.035em]">{post.title}</h1>
          {post.excerpt && <p className="lede mt-5">{post.excerpt}</p>}
          <p className="label mt-5">
            By {author}
            {post.published && <> · Published <time dateTime={post.published}>{fmtDate(post.published)}</time></>}
            {post.modified && post.modified !== post.published && <> · Updated <time dateTime={post.modified}>{fmtDate(post.modified)}</time></>}
          </p>
          {post.image && <Image src={post.image.url} alt={post.image.alt} width={post.image.width} height={post.image.height} priority sizes="(max-width: 1024px) 100vw, 760px" className="mt-8 h-auto w-full rounded-[22px]" />}
          <div className="article mt-10" dangerouslySetInnerHTML={{ __html: post.html }} />
          {post.tags.length > 0 && (
            <nav aria-label="Article tags" className="mt-10 flex flex-wrap gap-2 border-t border-line pt-6">
              {post.tags.map((t) => <Link key={t.id} href={`/blog/tag/${t.slug}`} className="chip hover:bg-ink hover:text-paper">{plainText(t.name)}</Link>)}
            </nav>
          )}
        </article>
        <aside className="lg:col-span-4">
          <div className="card space-y-4 p-6 lg:sticky lg:top-28">
            <span className="eyebrow">Need this fixed?</span>
            <p className="text-xl font-semibold leading-tight tracking-tight">I set up tracking and run Meta and Google Ads for brands in Pakistan and abroad.</p>
            <BookButton loc="blog_sidebar" className="w-full" size="btn-sm" />
            <WhatsAppButton loc="blog_sidebar" className="btn-ghost w-full" size="btn-sm" />
            {relevant.length > 0 && (
              <div className="border-t border-line pt-4">
                <p className="text-sm font-semibold">Related services</p>
                <ul className="mt-2 space-y-1.5">{relevant.map((s) => <li key={s.slug}><Link className="text-sm text-brand-ink underline underline-offset-4" href={`/services/${s.slug}`}>{s.name} →</Link></li>)}</ul>
              </div>
            )}
          </div>
        </aside>
      </div>
      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="bg-paper-2/70 py-14">
          <div className="wrap">
            <h2 id="related-heading" className="h-sec mb-8">Related articles</h2>
            <Carousel label="Related articles">{related.map((p) => <PostCard key={p.id} post={p} heading="h3" />)}</Carousel>
          </div>
        </section>
      )}
      <CtaBand loc={`blog_${post.slug}`} title={relevant[0] ? `Need help with ${relevant[0].name.toLowerCase()}?` : undefined} />
    </>
  );
}
