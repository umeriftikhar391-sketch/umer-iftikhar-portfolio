"use client";
import { useRef, useState } from "react";
import { MOTION_GRAPHICS, SERVICES, SITE } from "@/lib/site";
import { Roundel } from "./ui";

// Short form (4 fields) on the homepage / CTA band; full variant on /contact.
// Posts to /api/contact, which emails the lead (EMAIL_USER / EMAIL_PASSWORD on Hostinger).
// If delivery fails, it offers a prefilled WhatsApp / email send so no lead is lost.
export default function LeadForm({ full = false, dark = false, loc, service, submitLabel, hiddenDetails }: { full?: boolean; dark?: boolean; loc: string; service?: string; submitLabel?: string; hiddenDetails?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "fallback">("idle");
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const startedAt = useRef(Date.now());
  const field = `w-full rounded-xl px-4 py-3.5 text-[0.98rem] outline-none transition-shadow ${
    dark ? "bg-paper/8 text-paper placeholder:text-paper/60 ring-1 ring-paper/20 focus:ring-2 focus:ring-brand" : "bg-white text-ink placeholder:text-muted ring-1 ring-line focus:ring-2 focus:ring-brand"
  }`;
  const lab = `mb-1.5 block text-sm font-medium ${dark ? "text-paper/80" : "text-ink-2"}`;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>;
    setState("sending"); setError(""); setFieldErrors({});
    const message = data.details?.trim() || `Quick enquiry from the ${loc.replace(/_/g, " ")} form: interested in ${data.service || "a project"}.`;
    const payload = { name: data.name, email: data.email, phone: data.phone, company: data.company || "", service: data.service, message, source: loc, startedAt: startedAt.current, website: data.website || "" };
    // The API silently drops submissions made <3s after page load (bot check). Autofill can be that fast,
    // so wait out the remainder instead of losing a real lead.
    const wait = 3200 - (Date.now() - startedAt.current);
    if (wait > 0) await new Promise((r) => setTimeout(r, wait));
    let res: Response | null = null;
    let body: { success?: boolean; error?: string; errors?: Record<string, string> } = {};
    try {
      res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      body = await res.json().catch(() => ({}));
    } catch {}
    const w = window as unknown as { dataLayer?: object[] };
    w.dataLayer = w.dataLayer || [];
    if (res?.ok && body.success) {
      // GTM (GTM-59B86S87) fires the Meta "Lead" and GA4 "generate_lead" tags on this exact event name. Do not rename it.
      w.dataLayer.push({ event: "portfolio_lead_success", form_location: loc, service: data.service || "" });
      w.dataLayer.push({ event: "generate_lead", form_location: loc, service: data.service || "" });
      setState("done");
      return;
    }
    if (res && (res.status === 422 || res.status === 429)) {
      setFieldErrors(body.errors || {}); setError(body.error || "Please check the form."); setState("idle");
      return;
    }
    // Not delivered: never pretend it was. Offer a one-tap WhatsApp / email send with the message prefilled.
    setMsg(`Hi Umer, I'm ${data.name}. I need help with: ${data.service || "a project"}. ${data.details || ""} Email: ${data.email || ""}${data.phone ? " / Phone: " + data.phone : ""}`.replace(/\s+/g, " ").trim());
    w.dataLayer.push({ event: "lead_form_fallback", form_location: loc });
    setState("fallback");
  }

  if (state === "fallback")
    return (
      <div role="status" className={`rounded-2xl p-8 ${dark ? "bg-paper/8 ring-1 ring-paper/20" : "card"}`}>
        <p className="text-2xl font-semibold tracking-tight">One more tap to send it.</p>
        <p className={`mt-2 ${dark ? "text-paper/75" : "text-ink-2"}`}>Your message is ready. Send it on WhatsApp or by email and I&apos;ll reply personally.</p>
        <div className="mt-5 grid gap-2 sm:grid-cols-2">
          <a className="btn btn-primary btn-sm" data-cta="whatsapp" data-loc={`${loc}_fallback`} target="_blank" rel="noopener" href={`https://wa.me/${SITE.phoneE164.replace("+", "")}?text=${encodeURIComponent(msg)}`}>Send on WhatsApp</a>
          <a className={`btn btn-sm ${dark ? "btn-ghost-light" : "btn-ghost"}`} data-cta="email" data-loc={`${loc}_fallback`} href={`mailto:${SITE.email}?subject=${encodeURIComponent("Project enquiry")}&body=${encodeURIComponent(msg)}`}>Send by email</a>
        </div>
      </div>
    );

  if (state === "done")
    return (
      <div role="status" className={`rounded-2xl p-8 ${dark ? "bg-paper/8 ring-1 ring-paper/20" : "card"}`}>
        <p className="text-2xl font-semibold tracking-tight">Thanks, got it.</p>
        <p className={`mt-2 ${dark ? "text-paper/75" : "text-ink-2"}`}>I personally review every enquiry and will reply with next steps. Prefer WhatsApp? Message me on {SITE.phoneDisplay}.</p>
      </div>
    );

  return (
    <form onSubmit={onSubmit} className="grid gap-4" aria-label="Project enquiry">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      {hiddenDetails && !full && <input type="hidden" name="details" value={hiddenDetails} />}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className={full ? "" : "sm:col-span-2"}>
          <label className={lab} htmlFor={`${loc}-name`}>Name</label>
          <input id={`${loc}-name`} name="name" required minLength={2} autoComplete="name" className={field} placeholder="Your full name" aria-invalid={!!fieldErrors.name} />
          {fieldErrors.name && <p className="mt-1 text-sm text-brand">{fieldErrors.name}</p>}
        </div>
        <div>
          <label className={lab} htmlFor={`${loc}-email`}>Email</label>
          <input id={`${loc}-email`} name="email" type="email" required autoComplete="email" className={field} placeholder="you@company.com" aria-invalid={!!fieldErrors.email} />
          {fieldErrors.email && <p className="mt-1 text-sm text-brand">{fieldErrors.email}</p>}
        </div>
        <div>
          <label className={lab} htmlFor={`${loc}-phone`}>Phone / WhatsApp</label>
          <input id={`${loc}-phone`} name="phone" type="tel" required autoComplete="tel" className={field} placeholder="+92 300 0000000" aria-invalid={!!fieldErrors.phone} />
          {fieldErrors.phone && <p className="mt-1 text-sm text-brand">{fieldErrors.phone}</p>}
        </div>
        {full && (
          <div>
            <label className={lab} htmlFor={`${loc}-company`}>Company <span className="opacity-80">(optional)</span></label>
            <input id={`${loc}-company`} name="company" autoComplete="organization" className={field} placeholder="Company or brand" />
          </div>
        )}
      </div>
      <div>
        <label className={lab} htmlFor={`${loc}-service`}>What do you need?</label>
        <select id={`${loc}-service`} name="service" required defaultValue={service || ""} className={field}>
          <option value="" disabled>Select a service</option>
          {SERVICES.map((s) => <option key={s.slug}>{s.name}</option>)}
          <option>{MOTION_GRAPHICS.name}</option>
          <option>Not sure yet</option>
        </select>
      </div>
      {full && (
        <div>
          <label className={lab} htmlFor={`${loc}-details`}>Project details</label>
          <textarea id={`${loc}-details`} name="details" rows={5} required minLength={10} className={field} placeholder="What are you selling, what's your current monthly budget, and what result do you want in the next 90 days?" />
        </div>
      )}
      {error && <p role="alert" className="text-sm font-medium text-brand">{error}</p>}
      <button type="submit" disabled={state === "sending"} className="btn btn-primary mt-1 w-full disabled:opacity-60" data-cta={submitLabel ? "form_submit" : undefined} data-loc={loc}>
        {state === "sending" ? "Sending…" : submitLabel || (full ? "Send project details" : "Get my free plan")}
        <Roundel />
      </button>
      <p className={`text-center text-xs ${dark ? "text-paper/70" : "text-muted"}`}>No spam. Your details are only used to reply to your enquiry.</p>
    </form>
  );
}
