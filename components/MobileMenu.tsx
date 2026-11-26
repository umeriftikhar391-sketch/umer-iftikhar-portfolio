"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { NAV, SERVICES, SITE } from "@/lib/site";
import { BookButton, WhatsAppButton } from "./ui";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="grid h-12 w-12 place-items-center rounded-full bg-ink text-paper lg:hidden"
      >
        <span className="relative block h-3 w-5">
          <span className={`absolute left-0 top-0 h-[2px] w-5 bg-current transition-transform duration-300 ${open ? "translate-y-[5px] rotate-45" : ""}`} />
          <span className={`absolute bottom-0 left-0 h-[2px] w-5 bg-current transition-transform duration-300 ${open ? "-translate-y-[5px] -rotate-45" : ""}`} />
        </span>
      </button>
      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-3 top-[84px] z-40 max-h-[calc(100dvh-100px)] overflow-y-auto rounded-3xl bg-paper p-6 shadow-2xl ring-1 ring-line lg:hidden"
      >
        <ul className="space-y-1">
          {NAV.map((n) => (
            <li key={n.href}>
              <Link href={n.href} className="block rounded-xl px-2 py-3 text-2xl font-semibold tracking-tight">{n.label}</Link>
            </li>
          ))}
          <li><Link href="/contact" className="block rounded-xl px-2 py-3 text-2xl font-semibold tracking-tight">Contact</Link></li>
        </ul>
        <p className="label mt-6 mb-2 px-2">Services</p>
        <ul className="grid grid-cols-2 gap-x-3">
          {SERVICES.map((s) => (
            <li key={s.slug}><Link href={`/services/${s.slug}`} className="block px-2 py-2 text-[0.95rem] text-ink-2">{s.name}</Link></li>
          ))}
        </ul>
        <div className="mt-6 grid gap-3">
          <BookButton loc="mobile_menu" className="w-full" />
          <WhatsAppButton loc="mobile_menu" className="btn-ghost w-full" label={`WhatsApp ${SITE.phoneDisplay}`} />
        </div>
      </div>
    </>
  );
}
