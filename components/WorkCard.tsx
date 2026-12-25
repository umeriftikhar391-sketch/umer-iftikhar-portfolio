import Image from "next/image";
import Link from "next/link";
import type { Work } from "@/lib/site";
import { ArrowUpRight } from "./ui";

export default function WorkCard({ w, desc, heading = "h2" }: { w: Work; i?: number; total?: number; desc?: string; heading?: "h2" | "h3" }) {
  const H = heading;
  return (
    <Link href={`/case-studies/${w.slug}`} data-tilt draggable={false} className="card group flex h-full flex-col overflow-hidden">
      <div className="work-media relative grid aspect-[16/10] place-items-center overflow-hidden" style={{ background: w.tint }}>
        {w.metric && <span className="result-badge absolute left-4 top-4">{w.metric}</span>}
        {w.shot ? (
          <Image src={w.shot} alt={`${w.name} website homepage`} fill sizes="(max-width: 640px) 100vw, 440px" draggable={false} className="object-cover object-top" />
        ) : w.logo ? (
          <Image src={w.logo.src} alt={`${w.name} logo`} width={w.logo.w} height={w.logo.h} draggable={false} className="h-[42%] w-auto object-contain" />
        ) : (
          <span className="px-6 text-center text-3xl font-display font-semibold tracking-[-0.045em] text-ink/80 md:text-4xl">{w.name}</span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="label">{w.sector}</p>
        <H className="mt-1 text-xl font-semibold tracking-tight">{w.name}</H>
        <p className="mt-1.5 text-[0.95rem] text-ink-2">{desc || w.line}</p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <div className="flex flex-wrap gap-1.5">{w.role.slice(0, 3).map((r) => <span key={r} className="chip">{r}</span>)}</div>
          <ArrowUpRight className="shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
        </div>
      </div>
    </Link>
  );
}
