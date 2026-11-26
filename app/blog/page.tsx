import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import BlogListing from "@/components/blog/BlogListing";
import { blogPage } from "@/lib/wordpress/api";
import { getPage } from "@/lib/content";
import { JsonLd, breadcrumbs } from "@/lib/schema";

const copy = getPage("blog");

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ page?: string | string[] }> }): Promise<Metadata> {
  const page = blogPage((await searchParams).page);
  const paged = page && page > 1;
  return { title: paged ? `Blog — Page ${page} | Umer Iftikhar` : copy.title, description: copy.description, alternates: { canonical: paged ? `/blog?page=${page}` : "/blog" } };
}

export default async function Blog({ searchParams }: { searchParams: Promise<{ page?: string | string[] }> }) {
  await connection();
  const page = blogPage((await searchParams).page);
  if (!page) notFound();
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Blog", path: "/blog" }])} />
      <BlogListing page={page} title={copy.hero.h1.join(" ")} intro={copy.hero.intro[0]} path="/blog" />
    </>
  );
}
