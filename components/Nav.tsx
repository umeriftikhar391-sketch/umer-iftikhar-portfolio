import Link from "next/link";
import { NAV, SITE } from "@/lib/site";
import { AvailablePill, BookButton, Wordmark } from "./ui";
import MobileMenu from "./MobileMenu";

// Header holds ONLY navigation (no headings, no CTA copy blocks) so the page H1 is always the first heading.
export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
        Skip to content
      </a>
      <div className="wrap">
        <nav aria-label="Main" className="mt-3 flex h-16 items-center justify-between gap-4 rounded-full bg-paper/80 pl-5 pr-2 ring-1 ring-line backdrop-blur-xl supports-[backdrop-filter]:bg-paper/65">
          <Link href="/" aria-label={`${SITE.name}, home`} className="text-[1.6rem] leading-none">
            <Wordmark />
          </Link>
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="rounded-full px-3.5 py-2 text-[0.93rem] font-medium text-ink-2 transition-colors hover:bg-ink/5 hover:text-ink">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            {SITE.available && <span className="hidden xl:block"><AvailablePill /></span>}
            <span className="hidden sm:block"><BookButton loc="nav" size="btn-sm" /></span>
            <MobileMenu />
          </div>
        </nav>
      </div>
    </header>
  );
}
