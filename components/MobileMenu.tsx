"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { MOTION_GRAPHICS, NAV, SERVICES, SITE, activeNav } from "@/lib/site";
import { BookButton, WhatsAppButton } from "./ui";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  // Close on navigation (state adjusted during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) { setLastPath(pathname); setOpen(false); }
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    document.querySelector<HTMLElement>("[data-site-header]")?.setAttribute("data-menu", String(open));
    if (open) panel.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) { setOpen(false); toggle.current?.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const items = [...NAV, { href: "/contact", label: "Contact" }];
  const current = activeNav(pathname, items);
  const isActive = (href: string) => href === current;

  return (
    <>
      <button
        ref={toggle}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="relative z-50 grid h-12 w-12 place-items-center rounded-full bg-ink text-paper transition-transform active:scale-95 lg:hidden"
      >
        <span className="relative block h-3 w-5">
          <span className={`absolute left-0 top-0 h-[2px] w-5 bg-current transition-transform duration-300 ${open ? "translate-y-[5px] rotate-45" : ""}`} />
          <span className={`absolute bottom-0 left-0 h-[2px] w-5 bg-current transition-transform duration-300 ${open ? "-translate-y-[5px] -rotate-45" : ""}`} />
        </span>
      </button>
      <div data-open={open} className="lg:hidden">
        <div className="mm-backdrop fixed inset-0 z-30 bg-ink/30" aria-hidden="true" onClick={() => setOpen(false)} />
        <div
          ref={panel}
          id="mobile-menu"
          inert={!open}
          className="mm-panel fixed inset-x-3 top-[84px] z-40 max-h-[calc(100dvh-100px)] overflow-y-auto overscroll-contain rounded-3xl bg-paper p-6 shadow-2xl ring-1 ring-line"
        >
          <ul className="space-y-1">
            {items.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={isActive(n.href) ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-xl px-2 py-3 text-2xl font-semibold tracking-tight active:bg-ink/5 aria-[current=page]:text-brand-ink"
                >
                  {n.label}
                  {isActive(n.href) && <span className="h-2 w-2 rounded-full bg-brand" aria-hidden="true" />}
                </Link>
              </li>
            ))}
          </ul>
          <p className="label mt-6 mb-2 px-2">Services</p>
          <ul className="grid grid-cols-2 gap-x-3">
            {[...SERVICES, { slug: MOTION_GRAPHICS.slug, name: MOTION_GRAPHICS.name }].map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} onClick={() => setOpen(false)} className="block rounded-lg px-2 py-2.5 text-[0.95rem] text-ink-2 active:bg-ink/5">{s.name}</Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 grid gap-3">
            <BookButton loc="mobile_menu" className="w-full" />
            <WhatsAppButton loc="mobile_menu" className="btn-ghost w-full" label={`WhatsApp ${SITE.phoneDisplay}`} />
          </div>
        </div>
      </div>
    </>
  );
}
