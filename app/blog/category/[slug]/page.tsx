import Archive, { archiveMetadata } from "@/components/blog/archive";

type P = { params: Promise<{ slug: string }>; searchParams: Promise<{ page?: string | string[] }> };
export async function generateMetadata({ params, searchParams }: P) {
  return archiveMetadata("category", (await params).slug, (await searchParams).page);
}
export default async function Page({ params, searchParams }: P) {
  return <Archive taxonomy="category" slug={(await params).slug} pageValue={(await searchParams).page} />;
}
