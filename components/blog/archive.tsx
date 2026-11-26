import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { blogPage, getTerm } from "@/lib/wordpress/api";
import { plainText } from "@/lib/wordpress/html";
import { JsonLd, breadcrumbs } from "@/lib/schema";
import BlogListing from "./BlogListing";

type Tax = "category" | "tag";
const api = (t: Tax) => (t === "category" ? "categories" : "tags");

// Titles/descriptions match the previous site exactly ("Meta Ads Articles | Umer Iftikhar").
export async function archiveMetadata(taxonomy: Tax, slug: string, pageValue?: string | string[]): Promise<Metadata> {
  await connection();
  const term = await getTerm(api(taxonomy), slug);
  if (!term) return { title: "Archive not found", robots: { index: false } };
  const name = plainText(term.name);
  const page = blogPage(pageValue);
  const path = `/blog/${taxonomy}/${slug}${page && page > 1 ? `?page=${page}` : ""}`;
  return {
    title: `${name} Articles${page && page > 1 ? ` — Page ${page}` : ""} | Umer Iftikhar`,
    description: plainText(term.description || "") || `Articles about ${name} from Umer Iftikhar.`,
    alternates: { canonical: path },
  };
}

export default async function Archive({ taxonomy, slug, pageValue }: { taxonomy: Tax; slug: string; pageValue?: string | string[] }) {
  await connection();
  const [term, page] = [await getTerm(api(taxonomy), slug), blogPage(pageValue)];
  if (!term || !page) notFound();
  const name = plainText(term.name);
  const path = `/blog/${taxonomy}/${slug}`;
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Blog", path: "/blog" }, { name, path }])} />
      <BlogListing page={page} term={term} taxonomy={taxonomy} title={`${name} articles`} intro={plainText(term.description || "") || `Explore ideas and practical advice on ${name}.`} path={path} />
    </>
  );
}
