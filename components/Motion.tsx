"use client";

// Progressive-enhancement motion layer.
// Content is fully visible in the server HTML; this only adds motion after hydration,
// never hides above-the-fold content, and does nothing under prefers-reduced-motion.
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

type LenisT = { raf: (t: number) => void; scrollTo: (t: number, o?: object) => void; destroy: () => void; on: (e: string, f: () => void) => void };

const fmt = (n: number) => Math.round(n).toLocaleString("en-US");

/** Resolve after window load + an idle slot, so motion code never competes with first paint. */
function afterLoadIdle(): Promise<void> {
  return new Promise((resolve) => {
    const idle = () => {
      const ric = (window as unknown as { requestIdleCallback?: (f: () => void, o?: object) => number }).requestIdleCallback;
      if (ric) ric(() => resolve(), { timeout: 2000 });
      else setTimeout(resolve, 300);
    };
    if (document.readyState === "complete") idle();
    else window.addEventListener("load", idle, { once: true });
  });
}

export default function Motion() {
  const pathname = usePathname();
  const lenisRef = useRef<LenisT | null>(null);

  // Mobile sticky bar + CTA click tracking (always on, independent of motion preference)
  useEffect(() => {
    const bar = document.querySelector<HTMLElement>("[data-mobile-bar]");
    const finalCta = document.getElementById("final-cta");
    let ctaVisible = false;
    const io = finalCta
      ? new IntersectionObserver(([e]) => { ctaVisible = e.isIntersecting; onScroll(); }, { threshold: 0.15 })
      : null;
    if (finalCta && io) io.observe(finalCta);
    function onScroll() {
      if (bar) bar.dataset.show = String(window.scrollY > 520 && !ctaVisible);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Same dataLayer events as the previous site (whatsapp_click, email_click, phone_click, cta_click), so GTM triggers keep working.
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("a, button");
      if (!el) return;
      const w = window as unknown as { dataLayer?: object[]; fbq?: unknown };
      w.dataLayer = w.dataLayer || [];
      const href = el.getAttribute("href") || "";
      const base = { link_text: (el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 80), link_url: href, page_path: location.pathname };
      if (href.includes("wa.me/")) w.dataLayer.push({ event: "whatsapp_click", ...base });
      else if (href.startsWith("mailto:")) w.dataLayer.push({ event: "email_click", ...base });
      else if (href.startsWith("tel:")) w.dataLayer.push({ event: "phone_click", ...base });
      const cta = el.dataset.cta;
      if (cta) w.dataLayer.push({ event: "cta_click", cta_label: cta, cta_location: el.dataset.loc || "unknown", ...base });
    };
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick);
      io?.disconnect();
    };
  }, [pathname]);

  // Meta Pixel (if configured): the snippet sends the first PageView; send one per client-side navigation after that.
  const firstView = useRef(true);
  useEffect(() => {
    if (firstView.current) { firstView.current = false; return; }
    (window as unknown as { fbq?: (...a: unknown[]) => void }).fbq?.("track", "PageView");
  }, [pathname]);

  // Lenis smooth scroll (once)
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    let tick: ((t: number) => void) | null = null;
    (async () => {
      await afterLoadIdle();
      if (cancelled) return;
      const [{ default: Lenis }, { gsap }, { ScrollTrigger }] = await Promise.all([import("lenis"), import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const lenis = new Lenis({ lerp: 0.12, wheelMultiplier: 1 }) as unknown as LenisT;
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      tick = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    })();
    return () => {
      cancelled = true;
      lenisRef.current?.destroy();
      import("gsap").then(({ gsap }) => tick && gsap.ticker.remove(tick));
    };
  }, []);

  // Per-page reveals, counters, tilt, magnetic
  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true });
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(pointer: fine)").matches;
    const cleanups: (() => void)[] = [];

    if (!reduce && fine) {
      document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const x = (e.clientX - r.left - r.width / 2) * 0.25;
          const y = (e.clientY - r.top - r.height / 2) * 0.35;
          el.style.transform = `translate(${x}px, ${y}px)`;
        };
        const leave = () => (el.style.transform = "");
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        cleanups.push(() => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); });
      });
      document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          el.style.transform = `perspective(900px) rotateY(${px * 6}deg) rotateX(${-py * 6}deg) translateY(-4px)`;
        };
        const leave = () => (el.style.transform = "");
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        cleanups.push(() => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); });
      });
    }

    if (reduce) return () => cleanups.forEach((f) => f());

    let ctx: { revert: () => void } | null = null;
    let cancelled = false;
    (async () => {
      await afterLoadIdle();
      if (cancelled) return;
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const vh = window.innerHeight;
      const below = (el: Element) => el.getBoundingClientRect().top > vh * 0.92;
      ctx = gsap.context(() => {
        document.querySelectorAll("[data-reveal]").forEach((el) => {
          if (!below(el)) return;
          gsap.from(el, { y: 28, opacity: 0, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
        });
        document.querySelectorAll("[data-stagger]").forEach((el) => {
          if (!below(el)) return;
          gsap.from(el.children, { y: 34, opacity: 0, duration: 1.1, ease: "expo.out", stagger: 0.07, scrollTrigger: { trigger: el, start: "top 86%", once: true } });
        });
        document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
          const end = Number(el.dataset.count);
          const o = { v: 0 };
          const run = () => { gsap.to(o, { v: end, duration: 1.8, ease: "expo.out", onUpdate: () => { el.textContent = fmt(o.v); } }); };
          if (below(el)) {
            el.textContent = "0";
            ScrollTrigger.create({ trigger: el, start: "top 90%", once: true, onEnter: run });
          }
        });
        document.querySelectorAll<HTMLElement>("[data-draw]").forEach((el) => {
          gsap.fromTo(el, { scaleX: 0 }, { scaleX: 1, ease: "none", transformOrigin: "left center", scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 50%", scrub: 0.6 } });
        });
      });
      ScrollTrigger.refresh();
      // Keyboard users: if focus lands inside a not-yet-revealed block, show it at once.
      const onFocus = (e: FocusEvent) => {
        const host = (e.target as HTMLElement).closest<HTMLElement>("[data-reveal], [data-stagger] > *");
        if (host) gsap.to(host, { opacity: 1, y: 0, duration: 0.2, overwrite: true });
      };
      document.addEventListener("focusin", onFocus);
      cleanups.push(() => document.removeEventListener("focusin", onFocus));
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
      cleanups.forEach((f) => f());
    };
  }, [pathname]);

  return null;
}
