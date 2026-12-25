"use client";

// Free ROAS calculator. Runs fully in the browser. Formulas match the ones documented on the page.
import { useEffect, useMemo, useState } from "react";
import { SITE } from "@/lib/site";

const CURRENCIES = ["PKR", "USD", "AED", "GBP", "EUR", "SAR"] as const;
const INDUSTRIES = ["Ecommerce", "Education", "Real estate", "Healthcare", "Professional services", "B2B", "Other"];
const PLATFORMS = ["Meta Ads (Facebook & Instagram)", "Google Search Ads", "Google Shopping / PMax", "Other"];
const COUNTRIES = ["Pakistan", "United Arab Emirates", "Saudi Arabia", "United Kingdom", "United States", "Other"];
const SHARE_KEYS = ["budget", "goal", "cpc", "cvr", "close", "value", "margin", "cur"] as const;
type Mode = "forecast" | "actual";
type Goal = "leads" | "purchases";

const n = (v: string) => {
  const x = parseFloat(v.replace(/,/g, ""));
  return Number.isFinite(x) ? x : NaN;
};

function Field({ label, value, onChange, suffix, hint, id }: { label: string; value: string; onChange: (v: string) => void; suffix?: string; hint?: string; id: string }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink-2">{label}</label>
      <div className="flex items-center rounded-xl bg-white ring-1 ring-line focus-within:ring-2 focus-within:ring-brand">
        <input id={id} inputMode="decimal" value={value} onChange={(e) => onChange(e.target.value)} className="w-full rounded-xl bg-transparent px-4 py-3 font-mono outline-none" />
        {suffix && <span className="pr-4 font-mono text-sm text-muted">{suffix}</span>}
      </div>
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </div>
  );
}

function Sel({ id, label, value, set, opts }: { id: string; label: string; value: string; set: (v: string) => void; opts: string[] }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink-2">{label}</label>
      <select id={id} value={value} onChange={(e) => set(e.target.value)} className="w-full rounded-xl bg-white px-4 py-3 ring-1 ring-line">
        {opts.map((o) => <option key={o}>{o}</option>)}
      </select>
    </div>
  );
}

// Module-level so React keeps the same component between renders (no remount on every keystroke).
function Out({ k, v, big }: { k: string; v: string; big?: boolean }) {
  return (
    <div className={big ? "col-span-2" : ""}>
      <dt className="label !text-paper/60">{k}</dt>
      <dd className={`mt-1 font-mono tabular-nums ${big ? "text-5xl font-medium tracking-tight" : "text-xl"}`}>{v}</dd>
    </div>
  );
}

export default function RoasCalculator() {
  const [mode, setMode] = useState<Mode>("forecast");
  const [cur, setCur] = useState<(typeof CURRENCIES)[number]>("PKR");
  // forecast
  const [budget, setBudget] = useState("100000");
  const [goal, setGoal] = useState<Goal>("purchases");
  const [cpc, setCpc] = useState("40");
  const [cvr, setCvr] = useState("2");
  const [close, setClose] = useState("20");
  const [value, setValue] = useState("5000");
  const [margin, setMargin] = useState("50");
  const [industry, setIndustry] = useState(INDUSTRIES[0]);
  const [platform, setPlatform] = useState(PLATFORMS[0]);
  const [country, setCountry] = useState(COUNTRIES[0]);
  const [example, setExample] = useState(false);
  const [copied, setCopied] = useState("");
  // actual
  const [spend, setSpend] = useState("");
  const [revenue, setRevenue] = useState("");
  const [orders, setOrders] = useState("");
  const [aMargin, setAMargin] = useState("40");
  const [clicks, setClicks] = useState("");
  const [leads, setLeads] = useState("");
  const [impr, setImpr] = useState("");

  // Share links carry forecast assumptions only, never actual results.
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    if (!q.has("budget")) return;
    const set: Record<string, (v: string) => void> = { budget: setBudget, cpc: setCpc, cvr: setCvr, close: setClose, value: setValue, margin: setMargin };
    for (const k of Object.keys(set)) { const v = q.get(k); if (v) set[k](v); }
    if (q.get("goal") === "leads" || q.get("goal") === "purchases") setGoal(q.get("goal") as Goal);
    const c = q.get("cur"); if (c && (CURRENCIES as readonly string[]).includes(c)) setCur(c as (typeof CURRENCIES)[number]);
  }, []);

  function loadExample() {
    setMode("forecast"); setGoal("purchases"); setBudget("100000"); setCpc("50"); setCvr("2"); setValue("6000"); setMargin("50"); setExample(true);
  }
  async function copy(text: string, what: string) {
    try { await navigator.clipboard.writeText(text); setCopied(what); setTimeout(() => setCopied(""), 2000); } catch {}
  }
  function shareLink() {
    const vals: Record<string, string> = { budget, goal, cpc, cvr, close, value, margin, cur };
    const q = new URLSearchParams(SHARE_KEYS.map((k) => [k, vals[k]]));
    return `${location.origin}${location.pathname}?${q.toString()}`;
  }

  const money = (v: number) => (Number.isFinite(v) ? `${cur} ${Math.round(v).toLocaleString("en-US")}` : "—");
  const num = (v: number, d = 0) => (Number.isFinite(v) ? v.toLocaleString("en-US", { maximumFractionDigits: d, minimumFractionDigits: d }) : "—");
  const x = (v: number) => (Number.isFinite(v) ? `${v.toFixed(2)}x` : "—");
  const pct = (v: number) => (Number.isFinite(v) ? `${(v * 100).toFixed(2)}%` : "—");

  const f = useMemo(() => {
    const B = n(budget), C = n(cpc), R = n(cvr) / 100, CL = n(close) / 100, V = n(value), M = n(margin) / 100;
    const calc = (b: number) => {
      const clk = b / C;
      const conv = clk * R;
      const customers = goal === "leads" ? conv * CL : conv;
      const rev = customers * V;
      return { clk, conv, customers, rev, roas: rev / b, cpa: b / customers, cpl: goal === "leads" ? b / conv : NaN, profit: rev * M - b };
    };
    return { ...calc(B), be: 1 / M, beCpa: V * M, scen: [0.5, 1, 2].map((k) => ({ k, b: B * k, ...calc(B * k) })) };
  }, [budget, cpc, cvr, close, value, margin, goal]);

  const a = useMemo(() => {
    const S = n(spend), Rv = n(revenue), O = n(orders), M = n(aMargin) / 100, Ck = n(clicks), L = n(leads), I = n(impr);
    return { roas: Rv / S, cpa: S / O, be: 1 / M, profit: Rv * M - S, beCpa: (Rv / O) * M, cpc: S / Ck, cpl: S / L, ctr: Ck / I, cvr: (O || L) / Ck };
  }, [spend, revenue, orders, aMargin, clicks, leads, impr]);

  const roasNow = mode === "forecast" ? f.roas : a.roas;
  const beNow = mode === "forecast" ? f.be : a.be;
  const healthy = Number.isFinite(roasNow) && Number.isFinite(beNow) && roasNow >= beNow;

  return (
    <div className="grid overflow-hidden rounded-[26px] bg-paper text-ink ring-1 ring-line lg:grid-cols-12">
      <div className="bg-paper-2/60 p-6 sm:p-8 lg:col-span-7">
        <div role="tablist" aria-label="Calculator mode" className="inline-flex rounded-full bg-white p-1 ring-1 ring-line">
          {(["forecast", "actual"] as Mode[]).map((m) => (
            <button key={m} role="tab" aria-selected={mode === m} onClick={() => setMode(m)} className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${mode === m ? "bg-ink text-paper" : "text-ink-2"}`}>
              {m === "forecast" ? "Forecast my results" : "Calculate my actual ROAS"}
            </button>
          ))}
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="cur" className="mb-1.5 block text-sm font-medium text-ink-2">Currency (labels only, no conversion)</label>
            <select id="cur" value={cur} onChange={(e) => setCur(e.target.value as typeof cur)} className="w-full rounded-xl bg-white px-4 py-3 ring-1 ring-line">
              {CURRENCIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <Sel id="industry" label="Industry" value={industry} set={setIndustry} opts={INDUSTRIES} />
          <Sel id="platform" label="Platform" value={platform} set={setPlatform} opts={PLATFORMS} />
          <Sel id="country" label="Target country" value={country} set={setCountry} opts={COUNTRIES} />
          {mode === "forecast" ? (
            <>
              <div>
                <label htmlFor="goal" className="mb-1.5 block text-sm font-medium text-ink-2">Goal</label>
                <select id="goal" value={goal} onChange={(e) => setGoal(e.target.value as Goal)} className="w-full rounded-xl bg-white px-4 py-3 ring-1 ring-line">
                  <option value="purchases">Purchases (ecommerce)</option>
                  <option value="leads">Leads (services)</option>
                </select>
              </div>
              <Field id="budget" label="Monthly ad budget" value={budget} onChange={setBudget} suffix={cur} />
              <Field id="cpc" label="Cost per click (assumption)" value={cpc} onChange={setCpc} suffix={cur} />
              <Field id="cvr" label={goal === "leads" ? "Click → lead rate" : "Click → purchase rate"} value={cvr} onChange={setCvr} suffix="%" />
              {goal === "leads" && <Field id="close" label="Lead → customer close rate" value={close} onChange={setClose} suffix="%" />}
              <Field id="value" label={goal === "leads" ? "Customer value" : "Average order value"} value={value} onChange={setValue} suffix={cur} />
              <Field id="margin" label="Gross margin" value={margin} onChange={setMargin} suffix="%" hint="After product, delivery and payment costs" />
            </>
          ) : (
            <>
              <Field id="spend" label="Total ad spend" value={spend} onChange={setSpend} suffix={cur} />
              <Field id="revenue" label="Revenue attributed to ads" value={revenue} onChange={setRevenue} suffix={cur} />
              <Field id="orders" label="Purchases or new customers" value={orders} onChange={setOrders} />
              <Field id="amargin" label="Gross margin" value={aMargin} onChange={setAMargin} suffix="%" />
              <Field id="clicks" label="Clicks (optional)" value={clicks} onChange={setClicks} />
              <Field id="leads" label="Leads (optional)" value={leads} onChange={setLeads} />
              <Field id="impr" label="Impressions (optional)" value={impr} onChange={setImpr} />
            </>
          )}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <button type="button" onClick={loadExample} className="btn btn-ghost btn-sm">Load example</button>
          {example && mode === "forecast" && <span className="chip">Illustrative scenario, not industry averages</span>}
        </div>
        <p className="mt-4 text-xs text-muted">{mode === "forecast" ? "Forecasts are estimates built only from your assumptions. No industry benchmarks are applied." : "Use the same currency, date range and campaigns for every input."}</p>
      </div>

      <div className="band-dark relative p-6 sm:p-8 lg:col-span-5" aria-live="polite">
        <div aria-hidden="true" className={`absolute -right-24 -top-24 h-64 w-64 rounded-full ${healthy ? "bg-[radial-gradient(closest-side,rgba(31,157,85,.4),transparent)]" : "bg-[radial-gradient(closest-side,rgba(229,57,53,.4),transparent)]"}`} />
        <div className="relative">
          <p className="label">{mode === "forecast" ? "Projected results" : "Your results"}</p>
          <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-5">
            <Out big k="ROAS" v={x(roasNow)} />
            <Out k="Break-even ROAS" v={x(beNow)} />
            {mode === "forecast" ? (
              <>
                <Out k="Revenue" v={money(f.rev)} />
                <Out k="Clicks" v={num(f.clk)} />
                <Out k={goal === "leads" ? "Leads" : "Purchases"} v={num(f.conv)} />
                {goal === "leads" && <Out k="Cost per lead" v={money(f.cpl)} />}
                <Out k={goal === "leads" ? "Cost per customer" : "Cost per purchase"} v={money(f.cpa)} />
                <Out k="Break-even CPA" v={money(f.beCpa)} />
                <Out k="Profit after ads" v={money(f.profit)} />
              </>
            ) : (
              <>
                <Out k="ROAS %" v={pct(a.roas)} />
                <Out k="CPA" v={money(a.cpa)} />
                <Out k="Break-even CPA" v={money(a.beCpa)} />
                <Out k="Profit after ads" v={money(a.profit)} />
                <Out k="CPC" v={money(a.cpc)} />
                <Out k="Cost per lead" v={money(a.cpl)} />
                <Out k="CTR" v={pct(a.ctr)} />
                <Out k="Conversion rate" v={pct(a.cvr)} />
              </>
            )}
          </dl>
          {Number.isFinite(roasNow) && Number.isFinite(beNow) && (
            <p className={`mt-6 rounded-xl p-4 text-sm ${healthy ? "bg-ok/15 text-paper" : "bg-brand/20 text-paper"}`}>
              {healthy ? "Above break-even: each sale covers its ad cost from gross profit." : "Below break-even: ads cost more than the gross profit they bring in."}
            </p>
          )}
          {mode === "forecast" && Number.isFinite(f.roas) && (
            <table className="mt-6 w-full text-left font-mono text-sm">
              <caption className="label mb-2 text-left !text-paper/60">Budget scenarios</caption>
              <thead><tr className="text-paper/60"><th className="py-1 font-normal">Budget</th><th className="font-normal">Revenue</th><th className="font-normal">Profit</th></tr></thead>
              <tbody>
                {f.scen.map((s) => (
                  <tr key={s.k} className="border-t border-paper/10"><td className="py-2">{money(s.b)}</td><td>{money(s.rev)}</td><td className={s.profit >= 0 ? "text-ok" : "text-brand"}>{money(s.profit)}</td></tr>
                ))}
              </tbody>
            </table>
          )}
          <div className="mt-6 grid grid-cols-2 gap-2">
            <button type="button" className="btn btn-ghost-light btn-sm" onClick={() => copy(
              mode === "forecast"
                ? `ROAS forecast (${industry}, ${platform}, ${country}): budget ${money(n(budget))}, ROAS ${x(f.roas)}, break-even ${x(f.be)}, revenue ${money(f.rev)}, profit after ads ${money(f.profit)}`
                : `Actual ROAS (${industry}, ${platform}, ${country}): ROAS ${x(a.roas)}, break-even ${x(a.be)}, CPA ${money(a.cpa)}, profit after ads ${money(a.profit)}`,
              "results")}>{copied === "results" ? "Copied" : "Copy results"}</button>
            <button type="button" disabled={mode !== "forecast"} title={mode !== "forecast" ? "Share links include forecast assumptions only" : undefined} className="btn btn-ghost-light btn-sm disabled:opacity-40" onClick={() => copy(shareLink(), "link")}>{copied === "link" ? "Link copied" : "Share link"}</button>
          </div>
          <a href={SITE.whatsapp} target="_blank" rel="noopener" data-cta="whatsapp" data-loc="roas_calc" className="btn btn-primary btn-sm mt-3 w-full">
            Discuss these numbers with me
          </a>
        </div>
      </div>
    </div>
  );
}
