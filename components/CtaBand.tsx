import { SITE } from "@/lib/site";
import LeadForm from "./LeadForm";
import { BookButton, Txt, WhatsAppButton } from "./ui";

const STEPS = [
  "I review your business, ads, site and tracking.",
  "We talk through what I found on a strategy call.",
  "You get a prioritised plan with scope and next steps.",
];

export default function CtaBand({ title = "Let's find what's costing you sales.", intro, loc }: { title?: string; intro?: string; loc: string }) {
  return (
    <section id="final-cta" aria-labelledby="final-cta-title" className="band-dark relative overflow-hidden py-16 md:py-20">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(229,57,53,.25),transparent)]" />
      <div className="wrap relative grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7" data-reveal>
          <span className="eyebrow">Your next step</span>
          <h2 id="final-cta-title" className="h-sec mt-5 max-w-[14ch]">{title}</h2>
          <p className="lede mt-6 max-w-xl"><Txt>{intro || "Book a free call, or WhatsApp me. I personally reply to every enquiry."}</Txt></p>
          <div className="mt-9 flex flex-wrap gap-3">
            <BookButton loc={loc} />
            <WhatsAppButton loc={loc} className="btn-ghost-light" label={`WhatsApp ${SITE.phoneDisplay}`} />
          </div>
          <ol className="mt-10 grid gap-4 sm:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s} className="border-t border-paper/20 pt-4">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-brand text-xs font-semibold text-white">{i + 1}</span>
                <p className="mt-2 text-[0.95rem] text-paper/80">{s}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="lg:col-span-5" data-reveal>
          <div className="rounded-3xl bg-paper/[0.04] p-6 ring-1 ring-paper/15 sm:p-8">
            <p className="mb-5 text-lg font-semibold">Or send a quick note</p>
            <LeadForm dark loc={`${loc}_form`} />
          </div>
        </div>
      </div>
    </section>
  );
}
