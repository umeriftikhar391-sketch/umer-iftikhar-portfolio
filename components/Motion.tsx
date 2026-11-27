"use client";

// Progressive-enhancement motion layer.
// Content is fully visible in the server HTML; this only adds motion after hydration,
// never hides above-the-fold content, and does nothing under prefers-reduced-motion.
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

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

  // Header hide/show, mobile sticky bar + CTA click tracking (always on, independent of motion preference).
  // One passive scroll listener, batched to one rAF per frame, and it only touches the DOM when a value changes.
  useEffect(() => {
    const bar = document.querySelector<HTMLElement>("[data-mobile-bar]");
    const header = document.querySelector<HTMLElement>("[data-site-header]");
    const finalCta = document.getElementById("final-cta") || document.querySelector<HTMLElement>("[data-final-cta]");
    let ctaVisible = false;
    let lastY = window.scrollY;
    let raf = 0;
    const set = (el: HTMLElement | null, key: string, v: boolean) => {
      if (el && el.dataset[key] !== String(v)) el.dataset[key] = String(v);
    };
    const io = finalCta
      ? new IntersectionObserver(([e]) => { ctaVisible = e.isIntersecting; schedule(); }, { threshold: 0.15 })
      : null;
    if (finalCta && io) io.observe(finalCta);
    function update() {
      raf = 0;
      const y = window.scrollY;
      const dy = y - lastY;
      set(bar, "show", y > 520 && !ctaVisible);
      set(header, "scrolled", y > 24);
      if (header?.dataset.menu === "true" || y < 120) set(header, "hidden", false);
      else if (dy > 6) set(header, "hidden", true);
      else if (dy < -6) set(header, "hidden", false);
      if (Math.abs(dy) > 6) lastY = y;
    }
    function schedule() { if (!raf) raf = requestAnimationFrame(update); }
    const onScroll = schedule;
    update();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Decorative loops (service vignettes, logo marquee) only animate while on screen.
    const anim = new IntersectionObserver(
      (entries) => entries.forEach((e) => { (e.target as HTMLElement).dataset.on = String(e.isIntersecting); }),
      { rootMargin: "100px 0px" },
    );
    document.querySelectorAll("[data-anim]").forEach((el) => anim.observe(el));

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
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick);
      io?.disconnect();
      anim.disconnect();
    };
  }, [pathname]);

  // Meta Pixel (if configured): the snippet sends the first PageView; send one per client-side navigation after that.
  const firstView = useRef(true);
  useEffect(() => {
    if (firstView.current) { firstView.current = false; return; }
    (window as unknown as { fbq?: (...a: unknown[]) => void }).fbq?.("track", "PageView");
  }, [pathname]);

  // Per-page reveals, counters, tilt, magnetic
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(pointer: fine)").matches;
    const cleanups: (() => void)[] = [];

    // Pointer effects: measure once on enter (not on every move), write at most once per frame.
    const pointerFx = (selector: string, toTransform: (px: number, py: number, r: DOMRect) => string) => {
      document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
        let r: DOMRect | null = null, raf = 0, cx = 0, cy = 0;
        const enter = () => { r = el.getBoundingClientRect(); el.classList.add("is-near"); };
        const move = (e: PointerEvent) => {
          if (!r) enter();
          cx = e.clientX; cy = e.clientY;
          if (!raf) raf = requestAnimationFrame(() => {
            raf = 0;
            if (r) el.style.transform = toTransform((cx - r.left) / r.width - 0.5, (cy - r.top) / r.height - 0.5, r);
          });
        };
        const leave = () => { cancelAnimationFrame(raf); raf = 0; r = null; el.classList.remove("is-near"); el.style.transform = ""; };
        el.addEventListener("pointerenter", enter);
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        cleanups.push(() => { leave(); el.removeEventListener("pointerenter", enter); el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); });
      });
    };
    if (!reduce && fine) {
      pointerFx("[data-magnetic]", (px, py, r) => `translate(${px * r.width * 0.25}px, ${py * r.height * 0.35}px)`);
      pointerFx("[data-tilt]", (px, py) => `perspective(900px) rotateY(${px * 6}deg) rotateX(${-py * 6}deg) translateY(-4px)`);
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
