import Link from "next/link";
import { MOTION_GRAPHICS, SERVICES, SITE, WORK } from "@/lib/site";
import { Wordmark } from "./ui";

export default function Footer() {
  const col = "space-y-2.5 text-[0.95rem] text-paper/70";
  const a = "transition-colors hover:text-paper";
  return (
    <footer className="band-dark pb-28 pt-20 md:pb-12">
      <div className="wrap">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link href="/" className="text-5xl"><Wordmark /></Link>
            <p className="mt-5 max-w-xs text-paper/70">{SITE.role}. Paid media, SEO, websites and tracking for brands in Pakistan and abroad.</p>
            <p className="mt-6 space-y-1 text-sm text-paper/70">
              <a className={`${a} block`} href={`mailto:${SITE.email}`}>{SITE.email}</a>
              <a className={`${a} block`} href={SITE.whatsapp} target="_blank" rel="noopener" data-cta="whatsapp" data-loc="footer">WhatsApp {SITE.phoneDisplay}</a>
              <span className="block">{SITE.location.city}, {SITE.location.country} · Working worldwide</span>
            </p>
          </div>
          <div className="md:col-span-3">
            <p className="label mb-4">Services</p>
            <ul className={col}>{SERVICES.map((s) => <li key={s.slug}><Link className={a} href={`/services/${s.slug}`}>{s.name}</Link></li>)}<li><Link className={a} href={MOTION_GRAPHICS.path}>{MOTION_GRAPHICS.name}</Link></li></ul>
          </div>
          <div className="md:col-span-3">
            <p className="label mb-4">Case studies</p>
            <ul className={col}>
              {WORK.map((w) => <li key={w.slug}><Link className={a} href={`/case-studies/${w.slug}`}>{w.name}</Link></li>)}
            </ul>
          </div>
          <div className="md:col-span-2">
            <p className="label mb-4">Site</p>
            <ul className={col}>
              <li><Link className={a} href="/tools/roas-calculator">ROAS Calculator</Link></li>
              <li><Link className={a} href="/blog">Blog</Link></li>
              <li><Link className={a} href="/about">About</Link></li>
              <li><Link className={a} href="/contact">Contact</Link></li>
              <li><a className={a} href={SITE.socials.linkedin} target="_blank" rel="noopener">LinkedIn</a></li>
              <li><a className={a} href={SITE.socials.instagram} target="_blank" rel="noopener">Instagram</a></li>
              <li><a className={a} href={SITE.socials.facebook} target="_blank" rel="noopener">Facebook</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-16 flex flex-col justify-between gap-3 border-t border-paper/15 pt-6 text-sm text-paper/50 md:flex-row">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p>{SITE.location.city} · {SITE.location.country}</p>
        </div>
      </div>
    </footer>
  );
}
