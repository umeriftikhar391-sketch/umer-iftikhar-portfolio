import Link from "next/link";
import { notFound } from "next/navigation";
import { getPosts, getTerms, type WPTerm } from "@/lib/wordpress/api";
import { plainText } from "@/lib/wordpress/html";
import { Breadcrumbs } from "../ui";
import Signal from "../Signal";
import PostCard from "./PostCard";
import CtaBand from "../CtaBand";

export default async function BlogListing({ page, term, taxonomy, title, intro, path }: { page: number; term?: WPTerm; taxonomy?: "category" | "tag"; title: string; intro: string; path: string }) {
  const [result, categories] = await Promise.all([
    getPosts({ page, category: taxonomy === "category" ? term?.id : undefined, tag: taxonomy === "tag" ? term?.id : undefined }),
    getTerms("categories").catch(() => []),
  ]);
  if (page > 1 && (!result.posts.length || page > result.totalPages)) notFound();
  const pageLink = (n: number) => (n === 1 ? path : `${path}?page=${n}`);
  const chip = (active: boolean) => `chip ${active ? "!bg-paper !text-ink" : "!bg-paper/10 !text-paper hover:!bg-paper hover:!text-ink"}`;
  return (
    <>
      <section className="band-dark relative isolate mb-12 overflow-hidden pb-14 pt-32 md:pt-40">
        <Signal scene="stream" density={0.55} />
        <div className="wrap relative">
          <Breadcrumbs items={[{ name: "Blog", path: term ? "/blog" : undefined }, ...(term ? [{ name: plainText(term.name) }] : [])]} />
          <span className="eyebrow">Insights &amp; Ideas</span>
          <h1 className="mt-4 max-w-4xl text-[clamp(2.5rem,5.6vw,5rem)] font-semibold leading-[0.98] tracking-[-0.05em]">{title}</h1>
          <p className="lede mt-5 max-w-2xl">{intro}</p>
          <nav aria-label="Blog categories" className="mt-7 flex flex-wrap gap-2">
            <Link href="/blog" className={chip(!term)}>All articles</Link>
            {categories.map((c) => (
              <Link key={c.id} href={`/blog/category/${c.slug}`} className={chip(taxonomy === "category" && c.slug === term?.slug)}>{plainText(c.name)}</Link>
            ))}
          </nav>
        </div>
      </section>
      <section className="pb-16 md:pb-20">
        <div className="wrap">
          {result.posts.length > 0 ? (
            <div data-stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {result.posts.map((p) => <PostCard key={p.id} post={p} />)}
            </div>
          ) : (
            <div className="card p-10 text-center">
              <h2 className="text-2xl font-semibold">Articles are coming soon</h2>
              <p className="mt-3 text-ink-2">Check back for practical insights on marketing, websites and business growth.</p>
            </div>
          )}
          {result.totalPages > 1 && (
            <nav aria-label="Article pagination" className="mt-10 flex flex-wrap items-center justify-center gap-4">
              {page > 1 && <Link rel="prev" className="btn btn-ghost btn-sm" href={pageLink(page - 1)}>← Previous</Link>}
              <span className="label" aria-live="polite">Page {page} of {result.totalPages}</span>
              {page < result.totalPages && <Link rel="next" className="btn btn-ghost btn-sm" href={pageLink(page + 1)}>Next →</Link>}
            </nav>
          )}
        </div>
      </section>
      <CtaBand loc={term ? `blog_${taxonomy}` : "blog_index"} />
    </>
  );
}
