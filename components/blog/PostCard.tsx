import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/lib/wordpress/api";
import { plainText } from "@/lib/wordpress/html";
import { fmtDate } from "@/lib/blog";
import { ArrowUpRight } from "../ui";

export default function PostCard({ post, heading = "h2" }: { post: BlogPost; heading?: "h2" | "h3" }) {
  const H = heading;
  return (
    <Link href={`/blog/${post.slug}`} className="card group flex h-full flex-col overflow-hidden">
      {post.image ? (
        <Image src={post.image.url} alt={post.image.alt} width={post.image.width} height={post.image.height} sizes="(max-width: 768px) 100vw, 33vw" className="aspect-[16/9] w-full object-cover" />
      ) : (
        <div className="grid aspect-[16/9] place-items-center bg-[radial-gradient(80%_80%_at_80%_20%,rgba(229,57,53,.25),transparent_70%)] bg-paper-2 px-6">
          <span className="text-center text-sm font-semibold text-ink-2">{post.categories[0] ? plainText(post.categories[0].name) : "Insights"}</span>
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <p className="label">{post.published && fmtDate(post.published)}{post.categories[0] && ` · ${plainText(post.categories[0].name)}`}</p>
        <H className="mt-2 text-xl font-semibold leading-snug tracking-tight transition-colors group-hover:text-brand-ink">{post.title}</H>
        <p className="mt-2 line-clamp-3 text-[0.95rem] text-ink-2">{post.excerpt}</p>
        <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-brand-ink">Read article <ArrowUpRight /></span>
      </div>
    </Link>
  );
}
