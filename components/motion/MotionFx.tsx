"use client";

// Page-level motion for /services/motion-graphics. Everything is progressive: the server HTML is complete and
// readable; this adds the loader counter, follower cursor, kinetic letters, hover previews, a magnetic button
// and scroll-scrubbed reveals. transform/opacity only, one rAF per frame, nothing runs under reduced motion.
import { useEffect } from "react";

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export default function MotionFx() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".mx");
    if (!root) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const cleanups: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(t: Window | Document | HTMLElement, ev: K | string, fn: (e: never) => void, opt?: AddEventListenerOptions) => {
      t.addEventListener(ev, fn as EventListener, opt);
      cleanups.push(() => t.removeEventListener(ev, fn as EventListener));
    };

    // ── Loader: counts real frame loading (first 24 frames), min 700ms, max 2s ──
    const html = document.documentElement;
    const loaderCount = root.querySelector<HTMLElement>("[data-loader-count]");
    if (!html.classList.contains("mx-seen") && !reduce && loaderCount) {
      const t0 = performance.now();
      let target = 0, shown = 0, done = false, raf = 0;
      const finish = () => {
        if (done) return; done = true;
        html.classList.add("mx-loaded");
        try { sessionStorage.setItem("mx-seen", "1"); } catch {}
      };
      const tick = () => {
        const elapsed = performance.now() - t0;
        const goal = Math.max(target, Math.min(1, elapsed / 2000));
        shown = lerp(shown, goal, 0.12);
        loaderCount.textContent = String(Math.round(shown * 100)).padStart(3, "0");
        if ((shown > 0.985 && elapsed > 700) || elapsed > 2400) { loaderCount.textContent = "100"; finish(); return; }
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
      on(window, "mx-frames", (e: CustomEvent<number>) => { target = Math.min(1, e.detail); });
      cleanups.push(() => cancelAnimationFrame(raf));
    } else {
      html.classList.add("mx-loaded");
    }
    if (reduce) return () => cleanups.forEach((f) => f());

    // ── Pointer-driven effects (desktop only) ──
    if (fine) {
      const cursor = root.querySelector<HTMLElement>(".mx-cursor");
      const label = cursor?.querySelector<HTMLElement>(".mx-cursor-label");
      const preview = root.querySelector<HTMLElement>(".mx-preview");
      const kin = [...root.querySelectorAll<HTMLElement>("[data-kinetic] > span")];
      const orb = root.querySelector<HTMLElement>("[data-magnetic-orb]");
      let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my, px = mx, py = my;
      let raf = 0, moving = false, lastLabel = "", orbRect: DOMRect | null = null;
      let kinRects: DOMRect[] = [];

      const loop = () => {
        cx = lerp(cx, mx, 0.22); cy = lerp(cy, my, 0.22);
        px = lerp(px, mx, 0.1); py = lerp(py, my, 0.1);
        if (cursor) cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
        if (preview?.dataset.show === "true") preview.style.transform = `translate3d(${px}px, ${py}px, 0) rotate(${(mx - px) * 0.04}deg)`;
        if (Math.abs(cx - mx) + Math.abs(cy - my) + Math.abs(px - mx) + Math.abs(py - my) > 0.4) raf = requestAnimationFrame(loop);
        else { raf = 0; moving = false; }
      };
      const kick = () => { if (!moving) { moving = true; raf = requestAnimationFrame(loop); } };

      on(window, "pointermove", (e: PointerEvent) => {
        mx = e.clientX; my = e.clientY; kick();
        setLabel(e.target as HTMLElement);
        // kinetic letters: weight follows distance to the pointer
        if (kinRects.length) {
          kin.forEach((s, i) => {
            const r = kinRects[i];
            const d = Math.hypot(mx - (r.left + r.width / 2), my - (r.top + r.height / 2));
            const w = Math.round(lerp(900, 250, Math.min(1, d / 420)));
            s.style.fontVariationSettings = `"wght" ${w}`;
          });
        }
        // magnetic orb
        if (orb && orbRect) {
          const ox = mx - (orbRect.left + orbRect.width / 2), oy = my - (orbRect.top + orbRect.height / 2);
          const near = Math.hypot(ox, oy) < orbRect.width * 0.9;
          orb.style.transform = near ? `translate3d(${ox * 0.3}px, ${oy * 0.3}px, 0)` : "";
          orb.dataset.near = String(near);
        }
      }, { passive: true });
      const setLabel = (t: HTMLElement | null) => {
        const l = t?.closest<HTMLElement>("[data-cursor]")?.dataset.cursor || "";
        if (cursor && l !== lastLabel) { lastLabel = l; cursor.dataset.label = l ? "true" : "false"; if (label) label.textContent = l; }
      };
      const measure = () => {
        setLabel(document.elementFromPoint(mx, my) as HTMLElement | null);
        kinRects = kin.map((s) => s.getBoundingClientRect());
        orbRect = orb ? (orb.style.transform = "", orb.getBoundingClientRect()) : null;
      };
      // measure on scroll end / resize (cheap, not per move)
      let st = 0;
      on(window, "scroll", () => { clearTimeout(st); st = window.setTimeout(measure, 120); }, { passive: true });
      on(window, "resize", measure);
      setTimeout(measure, 300);
      root.classList.add("has-mx-cursor");

      // hover list → floating preview
      if (preview) {
        const items = [...preview.querySelectorAll<HTMLElement>("[data-preview-item]")];
        root.querySelectorAll<HTMLElement>("[data-preview]").forEach((row) => {
          on(row, "pointerenter", () => {
            preview.dataset.show = "true";
            items.forEach((it) => (it.dataset.on = String(it.dataset.previewItem === row.dataset.preview)));
            px = mx; py = my; kick();
          });
        });
        const list = root.querySelector<HTMLElement>("[data-hover-list]");
        if (list) on(list, "pointerleave", () => { preview.dataset.show = "false"; });
      }
      cleanups.push(() => cancelAnimationFrame(raf));
    }

    // ── Scroll-scrubbed reveals (GSAP, loaded lazily) ──
    let gctx: { revert: () => void } | null = null;
    let cancelled = false;
    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      gctx = gsap.context(() => {
        root.querySelectorAll<HTMLElement>("[data-words]").forEach((el) => {
          gsap.fromTo(el.children, { opacity: 0.14 }, { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: 0.6 } });
        });
        root.querySelectorAll<HTMLElement>("[data-fill]").forEach((el) => {
          const clip = el.querySelector(".mx-fill-clip"), top = el.querySelector(".mx-fill-top");
          if (!clip || !top) return;
          const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 85%", end: "top 30%", scrub: 0.6 } });
          tl.fromTo(clip, { xPercent: -100 }, { xPercent: 0, ease: "none" }, 0).fromTo(top, { xPercent: 100 }, { xPercent: 0, ease: "none" }, 0);
        });
        root.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
          const d = Number(el.dataset.parallax) || 40;
          gsap.fromTo(el, { y: -d }, { y: d, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
        });
        root.querySelectorAll<HTMLElement>(".mx-row").forEach((el) => {
          gsap.from(el, { yPercent: 60, opacity: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 92%", once: true } });
        });
      }, root);
      ScrollTrigger.refresh();
    })();

    return () => {
      cancelled = true;
      gctx?.revert();
      cleanups.forEach((f) => f());
      root.classList.remove("has-mx-cursor");
    };
  }, []);

  return null;
}
