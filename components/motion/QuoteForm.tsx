"use client";

// Quote form that remembers the visitor's preview pick (industry x motion style) and sends it with the lead.
import { useEffect, useState } from "react";
import LeadForm from "@/components/LeadForm";
import { MOTION_GRAPHICS } from "@/lib/site";

export default function QuoteForm() {
  const [choice, setChoice] = useState<{ industry: string; style: string } | null>(null);
  useEffect(() => {
    const on = (e: Event) => setChoice((e as CustomEvent<{ industry: string; style: string }>).detail);
    window.addEventListener("mx-choice", on);
    return () => window.removeEventListener("mx-choice", on);
  }, []);
  const details = choice ? `Motion website enquiry: ${choice.industry} website with ${choice.style.toLowerCase()} (picked in the live preview).` : undefined;
  return (
    <>
      {choice && (
        <p className="mx-pick" role="status">
          Your pick: <strong>{choice.industry}</strong> with <strong>{choice.style.toLowerCase()}</strong>
          <button type="button" onClick={() => setChoice(null)} className="mx-pick-clear">Clear</button>
        </p>
      )}
      <LeadForm dark loc="mg_quote_form" service={MOTION_GRAPHICS.name} submitLabel="Get a Quote" hiddenDetails={details} />
    </>
  );
}
