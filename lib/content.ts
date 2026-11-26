// Loads the structured page content migrated from the live site (see /content/*.json).
// Every heading, paragraph, list and FAQ from the old pages lives in these files.
import fs from "node:fs";
import path from "node:path";

export type Card = { title: string; body: string[]; list: string[]; links?: string[] };
export type Step = { n: string | null; title: string | null; body: string };
export type Def = { term: string; desc: string[] };
export type QA = { q: string; a: string[] };
export type Stat = { value: string; label: string };
export type Item =
  | { type: "cards"; data: Card[] }
  | { type: "steps"; data: Step[] }
  | { type: "list"; data: string[] }
  | { type: "defs"; data: Def[] }
  | { type: "faq"; data: QA[] }
  | { type: "stats"; data: Stat[] }
  | { type: "chips"; data: string[] }
  | { type: "cta"; data: string[] }
  | { type: "gallery"; data: string[] }
  | { type: "note"; data: string[] };
export type Section = { eyebrow: string | null; h2: string[]; intro: string[]; items: Item[] };
export type Hero = { eyebrow: string | null; h1: string[]; intro: string[]; bullets: string[]; ctas: string[] };
export type Page = { slug: string; title: string; description: string; hero: Hero; sections: Section[] };

const DIR = path.join(process.cwd(), "content");

export function getPage(file: string): Page {
  return JSON.parse(fs.readFileSync(path.join(DIR, `${file}.json`), "utf8"));
}


/** Sections that are the old page's closing "work with me" block. Rendered as our CTA band instead. */
export function isClosingCta(s: Section) {
  return s.items.length === 1 && s.items[0].type === "cards" && s.items[0].data.length === 1 && /what happens next/i.test(s.items[0].data[0].title);
}

export const h2Text = (h: string[]) => h.join(" ");
