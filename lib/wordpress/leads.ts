import type { LeadInput } from "@/lib/lead";
import { wordpressUrl } from "@/lib/wordpress/config";

const TIMEOUT_MS = 8000;

/** Leads are stored only when both the API URL and the server-side key are set. */
export function leadStorageConfigured() {
  return Boolean(process.env.WORDPRESS_API_URL?.trim() && process.env.WORDPRESS_LEADS_KEY?.trim());
}

/** Saves a lead in the private Leads list in WordPress. Throws if it was not stored. */
export async function saveLead(lead: LeadInput) {
  const api = wordpressUrl();
  const key = process.env.WORDPRESS_LEADS_KEY?.trim();
  if (!api || !key) throw new Error("WordPress lead storage is not configured.");
  const response = await fetch(new URL("../../umer-leads/v1/leads", api), {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Leads-Key": key },
    body: JSON.stringify(lead),
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (response.status !== 201) throw new Error(`WordPress returned HTTP ${response.status}.`);
}
