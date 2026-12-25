"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, BookButton } from "./ui";

// Three sliders, one answer. Same formulas as the full calculator:
// revenue = spend × ROAS, profit = revenue × margin − spend, break-even ROAS = 1 / margin.
const CUR = {
  USD: { min: 500, max: 20000, step: 500, start: 2000 },
  PKR: { min: 50000, max: 3000000, step: 50000, start: 300000 },
} as const;
type Cur = keyof typeof CUR;

function Slider({ id, label, value, text, min, max, step, onChange }: { id: string; label: string; value: number; text: string; min: number; max: number; step: number; onChange: (v: number) => void }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-paper/75">{label}</label>
        <output htmlFor={id} className="font-display text-2xl font-semibold tabular-nums tracking-[-0.03em]">{text}</output>
      </div>
      <input id={id} type="range" className="range" min={min} max={max} step={step} value={value} aria-valuetext={text}
        style={{ "--p": `${((value - min) / (max - min)) * 100}%` } as React.CSSProperties} onChange={(e) => onChange(Number(e.target.value))} />
    </div>
  );
}

export default function ProfitCheck() {
  const [cur, setCur] = useState<Cur>("USD");
  const [spend, setSpend] = useState<number>(CUR.USD.start);
  const [margin, setMargin] = useState(40);
  const [roas, setRoas] = useState(2);
  const money = (v: number) => `${cur === "USD" ? "$" : "Rs "}${Math.round(Math.abs(v)).toLocaleString("en-US")}`;
  const revenue = spend * roas;
  const profit = Math.round(revenue * (margin / 100) - spend);
  const goods = revenue * (1 - margin / 100);
  const breakEven = 100 / margin;
  const state = profit > 0 ? "up" : profit < 0 ? "down" : "even";

  return (
    <div className="grid overflow-hidden rounded-[26px] bg-ink text-paper lg:grid-cols-12">
      <div className="p-6 sm:p-9 lg:col-span-6">
        <div className="mb-7 flex items-center justify-between gap-4">
          <p className="tag text-paper/70">Move the sliders</p>
          <div className="flex rounded-full bg-paper/10 p-1" role="group" aria-label="Currency">
            {(Object.keys(CUR) as Cur[]).map((c) => (
              <button key={c} type="button" aria-pressed={cur === c} onClick={() => { setCur(c); setSpend(CUR[c].start); }}
                className={`tag h-9 rounded-full px-4 transition-colors ${cur === c ? "bg-paper text-ink" : "text-paper/75 hover:text-paper"}`}>{c}</button>
            ))}
          </div>
        </div>
        <div className="space-y-6">
          <Slider id="pc-spend" label="Monthly ad spend" value={spend} text={money(spend)} {...CUR[cur]} onChange={setSpend} />
          <Slider id="pc-margin" label="Your profit margin before ads" value={margin} text={`${margin}%`} min={10} max={80} step={5} onChange={setMargin} />
          <Slider id="pc-roas" label="Return on ad spend (ROAS)" value={roas} text={`${roas.toFixed(1)}x`} min={0.5} max={10} step={0.1} onChange={setRoas} />
        </div>
      </div>
      <div className="flex flex-col border-t border-paper/15 p-6 sm:p-9 lg:col-span-6 lg:border-l lg:border-t-0">
        <div aria-live="polite">
          <p className="text-paper/75">{state === "up" ? "After ads, you keep" : state === "down" ? "After ads, you lose" : "After ads, you break even"}</p>
          <p className={`mt-1 font-display text-[clamp(3.2rem,8vw,6.6rem)] font-semibold leading-none tabular-nums tracking-[-0.055em] ${state === "down" ? "text-[#ff6b66]" : "text-paper"}`}>
            {state === "down" ? "−" : ""}{money(profit)}
          </p>
          <p className="mt-4 max-w-[42ch] text-paper/80">
            At a {margin}% margin you need <strong className="text-paper">{breakEven.toFixed(1)}x ROAS</strong> just to break even.{" "}
            {state === "down" ? "Right now every sale costs you money." : state === "up" ? "Everything above that is profit." : ""}
          </p>
        </div>
        <div className="mt-8" aria-hidden="true">
          <div className="split flex h-3 gap-1 overflow-hidden rounded-full">
            <i className="bg-paper/30" style={{ flexGrow: goods }} />
            <i className="bg-paper" style={{ flexGrow: spend }} />
            {profit > 0 && <i className="bg-brand" style={{ flexGrow: profit }} />}
          </div>
          <div className="tag mt-3 flex flex-wrap gap-x-5 gap-y-1 text-paper/75">
            <span><b className="mr-2 inline-block h-2 w-2 rounded-full bg-paper/30" />Product cost</span>
            <span><b className="mr-2 inline-block h-2 w-2 rounded-full bg-paper" />Ads</span>
            <span><b className="mr-2 inline-block h-2 w-2 rounded-full bg-brand" />Profit</span>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 lg:mt-auto lg:pt-8">
          <BookButton loc="profit_check" label="Fix my numbers" />
          <Link href="/tools/roas-calculator" className="inline-flex min-h-11 items-center gap-1.5 font-semibold underline-offset-4 hover:underline">Open the full ROAS calculator <ArrowUpRight /></Link>
        </div>
      </div>
    </div>
  );
}
