"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MOTION_GRAPHICS, SITE } from "@/lib/site";
import { WhatsAppIcon } from "./ui";

// Sticky bottom bar on phones: appears after the hero, hides when the final CTA is on screen.
// On the motion page the primary action is the quote form on the same page, not a call booking.
export default function MobileBar() {
  const pathname = usePathname();
  const motion = pathname === MOTION_GRAPHICS.path;
  const external = SITE.booking.startsWith("http");
  return (
    <div role="region" aria-label="Quick contact" data-mobile-bar data-show="false" className={`mobile-bar fixed inset-x-0 bottom-0 z-40 p-3 pb-[max(12px,env(safe-area-inset-bottom))] md:hidden`}>
      <div className="flex gap-2 rounded-full bg-ink p-1.5 shadow-2xl">
        {motion ? (
          <a href="#quote" data-cta="get_quote" data-loc="mobile_bar" className="btn btn-primary btn-sm flex-1">Get a Quote</a>
        ) : pathname === SITE.booking ? (
          <a href="#project-form" data-cta="contact_form" data-loc="mobile_bar" className="btn btn-primary btn-sm flex-1">Send project details</a>
        ) : (
          <Link href={SITE.booking} {...(external ? { target: "_blank", rel: "noopener" } : {})} data-cta="book_call" data-loc="mobile_bar" className="btn btn-primary btn-sm flex-1">
            Book a Free Call
          </Link>
        )}
        <a href={SITE.whatsapp} target="_blank" rel="noopener" data-cta="whatsapp" data-loc="mobile_bar" aria-label="Chat on WhatsApp" className="btn btn-sm bg-[#25D366] px-4 text-ink">
          <WhatsAppIcon />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
