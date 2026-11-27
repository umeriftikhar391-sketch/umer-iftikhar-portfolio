import Link from "next/link";
import Mock from "./Mock";
import { ArrowUpRight } from "@/components/ui";
import { MOTION_GRAPHICS } from "@/lib/site";
import { INDUSTRIES } from "@/lib/motion-demos";

// Entry point to the motion service from listings (services index, homepage carousel).
export default function MotionServiceCard({ wide = false }: { wide?: boolean }) {
  const photo = INDUSTRIES.find((i) => i.id === "travel")!.photo;
  return (
    <div className="flex h-full flex-col">
    <Link href={MOTION_GRAPHICS.path} className={`mx-card group flex-1 ${wide ? "mx-card--wide" : ""}`} draggable={false}>
      <div className="mx-card-media" aria-hidden="true"><Mock industry="travel" style="parallax" label={false} /></div>
      <div className="mx-card-body">
        <span className="mx-card-kicker">New service</span>
        <h3 className="mx-card-title">Motion Websites</h3>
        <p className="mx-card-text">Scroll-driven, award-style motion websites and motion graphics for any industry.</p>
        <span className="mx-card-link">Build a live preview <ArrowUpRight /></span>
      </div>
    </Link>
    <p className="mt-2 px-1 text-xs text-muted">
      Sample photo: <a href={photo.page} target="_blank" rel="noopener" className="underline underline-offset-2">{photo.credit}</a> ({photo.license}), Wikimedia Commons
    </p>
    </div>
  );
}
