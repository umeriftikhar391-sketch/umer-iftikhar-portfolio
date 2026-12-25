import Link from "next/link";
import { SITE } from "@/lib/site";

export const Arrow = ({ className = "" }: { className?: string }) => (
  <svg className={`arrow ${className}`} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ArrowUpRight = ({ className = "" }: { className?: string }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M5 11l6-6M6 5h5v5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const WhatsAppIcon = ({ className = "" }: { className?: string }) => (
  <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4C2.7 15.6 2.2 13.8 2.2 12 2.2 6.6 6.6 2.2 12 2.2c2.6 0 5.1 1 6.9 2.9 1.8 1.8 2.9 4.3 2.9 6.9 0 5.4-4.4 9.8-9.8 9.8zm8.4-18.2C18.1 1.3 15.2 0 12 0 5.4 0 .1 5.3.1 11.9c0 2.1.6 4.2 1.6 6L0 24l6.3-1.6c1.8 1 3.8 1.5 5.7 1.5 6.6 0 11.9-5.3 11.9-11.9 0-3.2-1.2-6.2-3.5-8.4z" />
  </svg>
);

export const Check = ({ className = "" }: { className?: string }) => (
  <svg className={className} width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <circle cx="10" cy="10" r="10" fill="currentColor" opacity=".12" />
    <path d="M6 10.4l2.6 2.6L14 7.6" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Cross = ({ className = "" }: { className?: string }) => (
  <svg className={className} width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <circle cx="10" cy="10" r="10" fill="currentColor" opacity=".1" />
    <path d="M7 7l6 6M13 7l-6 6" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
  </svg>
);

/** Round icon seat used at the end of primary buttons. */
export const Roundel = () => (
  <span className="roundel" aria-hidden="true"><ArrowUpRight /><ArrowUpRight /></span>
);

/** Highlighted words; the fill swipes in once when scrolled into view (Motion.tsx sets data-on). */
export const Mark = ({ children }: { children: React.ReactNode }) => <span className="mark" data-mark>{children}</span>;

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-display font-semibold tracking-[-0.055em] ${className}`}>
      Umer<span className="text-brand">.</span>
    </span>
  );
}

export function BookButton({ loc, className = "", label = SITE.cta, size = "" }: { loc: string; className?: string; label?: string; size?: string }) {
  const external = SITE.booking.startsWith("http");
  return (
    <span data-magnetic className="inline-flex">
      <Link
        href={SITE.booking}
        {...(external ? { target: "_blank", rel: "noopener" } : {})}
        className={`btn ${size} ${className.includes("btn-ink") ? "" : "btn-primary"} ${className}`}
        data-cta="book_call"
        data-loc={loc}
      >
        {label}
        <Roundel />
      </Link>
    </span>
  );
}

export function WhatsAppButton({ loc, className = "btn-ghost", label = "WhatsApp me", size = "" }: { loc: string; className?: string; label?: string; size?: string }) {
  return (
    <a href={SITE.whatsapp} target="_blank" rel="noopener" className={`btn ${size} ${className}`} data-cta="whatsapp" data-loc={loc}>
      <WhatsAppIcon />
      {label}
    </a>
  );
}

export function Breadcrumbs({ items }: { items: { name: string; path?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="label mb-6">
      <ol className="flex flex-wrap items-center gap-2">
        <li><Link href="/" className="hover:underline">Home</Link></li>
        {items.map((it) => (
          <li key={it.name} className="flex items-center gap-2">
            <span aria-hidden="true">/</span>
            {it.path ? <Link href={it.path} className="hover:underline">{it.name}</Link> : <span aria-current="page" className="font-semibold">{it.name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Renders text; strips any leftover [ADD …] / [CONFIRM …] markers so they never reach the page. */
export function Txt({ children }: { children: string }) {
  return <>{children.replace(/\s*\[(?:ADD|CONFIRM)[^\]]*\]/g, "")}</>;
}

export function AvailablePill({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1.5 font-mono text-[0.74rem] text-ink ring-1 ring-line ${className}`}>
      <span className="pulse-dot" aria-hidden="true" />
      Available for new projects
    </span>
  );
}
