import { SITE } from "./site";

export const fmtDate = (iso: string) => new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

/** WordPress shows "admin" on some posts; attribute those to Umer for E-E-A-T. */
export const authorName = (name?: string) => (!name || /^admin$/i.test(name) ? SITE.name : name);
