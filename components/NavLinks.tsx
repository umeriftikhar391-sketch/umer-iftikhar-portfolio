"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV, activeNav } from "@/lib/site";

// Desktop nav links with the current section highlighted (aria-current).
export default function NavLinks() {
  const pathname = usePathname();
  const current = activeNav(pathname, NAV);
  const active = (href: string) => href === current;
  return (
    <ul className="hidden items-center gap-1 lg:flex">
      {NAV.map((n) => (
        <li key={n.href}>
          <Link
            href={n.href}
            aria-current={active(n.href) ? "page" : undefined}
            className="nav-link rounded-full px-3 py-2 xl:px-3.5 text-[0.93rem] font-medium text-ink-2 transition-colors hover:bg-ink/5 hover:text-ink"
          >
            {n.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
