// Three compact concept demos for /services/motion-graphics. Server-rendered, CSS-only loops on transform/opacity.
// data-anim lets Motion.tsx pause each one while it is offscreen; reduced motion leaves the static base frame.

const SAMPLES = [
  { kind: "hero", title: "Website hero animations", line: "Show the product working before anyone scrolls." },
  { kind: "ad", title: "Animated ads", line: "Short loops built for Reels, Stories and feed placements." },
  { kind: "explainer", title: "Product explainers", line: "Walk buyers through one feature in under a minute." },
] as const;

function Stage({ kind }: { kind: (typeof SAMPLES)[number]["kind"] }) {
  if (kind === "hero")
    return (
      <div className="absolute inset-4 rounded-xl bg-white p-3 ring-1 ring-line">
        <div className="flex gap-1"><span className="h-1.5 w-1.5 rounded-full bg-brand/70" /><span className="h-1.5 w-1.5 rounded-full bg-ink/15" /><span className="h-1.5 w-1.5 rounded-full bg-ink/15" /></div>
        <div className="mt-3 grid grid-cols-[1fr_0.9fr] gap-3">
          <div className="space-y-1.5">
            <span className="mgs-line block h-2.5 w-[90%] rounded bg-ink" />
            <span className="mgs-line mgs-d1 block h-2.5 w-[70%] rounded bg-ink" />
            <span className="mgs-line mgs-d2 block h-1.5 w-[80%] rounded bg-ink/20" />
            <span className="mgs-cta mt-2 block h-4 w-14 rounded-full bg-brand" />
          </div>
          <div className="mgs-card relative rounded-lg bg-paper-2 p-2">
            <span className="block h-1.5 w-8 rounded bg-ink/25" />
            <span className="mgs-bar mt-2 block h-6 origin-bottom rounded bg-ok/80" />
          </div>
        </div>
      </div>
    );
  if (kind === "ad")
    return (
      <div className="absolute inset-y-3 left-1/2 w-[34%] min-w-[92px] -translate-x-1/2 overflow-hidden rounded-[14px] bg-ink p-2">
        <div className="mgs-product mx-auto mt-2 aspect-square w-[70%] rounded-lg bg-[radial-gradient(circle_at_35%_30%,#fff,#f6d3d1_60%,#e5a19c)]" />
        <span className="mgs-badge absolute right-2 top-3 rounded-full bg-brand px-1.5 py-0.5 text-[0.6rem] font-bold text-white">-30%</span>
        <span className="mgs-copy mx-auto mt-2 block h-1.5 w-[70%] rounded bg-paper/70" />
        <span className="mgs-shop absolute inset-x-2 bottom-2 grid h-5 place-items-center rounded-full bg-paper text-[0.55rem] font-bold text-ink">Shop now</span>
      </div>
    );
  return (
    <div className="absolute inset-x-6 top-1/2 -translate-y-1/2">
      <div className="relative flex items-center justify-between">
        <span className="absolute inset-x-3 top-1/2 h-0.5 -translate-y-1/2 bg-ink/15" />
        <span className="mgs-progress absolute inset-x-3 top-1/2 h-0.5 origin-left -translate-y-1/2 bg-brand" />
        {[1, 2, 3].map((n) => (
          <span key={n} className={`mgs-step mgs-s${n} relative grid h-8 w-8 place-items-center rounded-full bg-white text-xs font-bold ring-1 ring-line`}>{n}</span>
        ))}
      </div>
      <div className="mt-4 flex justify-between text-[0.65rem] font-medium text-muted"><span>Connect</span><span>Set up</span><span>Launch</span></div>
    </div>
  );
}

export default function MotionSamples() {
  return (
    <ul data-stagger className="grid gap-4 md:grid-cols-3">
      {SAMPLES.map((s) => (
        <li key={s.kind} className="card p-4">
          <div className={`mgs relative h-40 overflow-hidden rounded-[14px] bg-paper-2`} data-anim aria-hidden="true">
            <Stage kind={s.kind} />
            <span className="absolute bottom-2 left-2 rounded-full bg-[#fff4d6] px-2 py-0.5 text-[0.62rem] font-semibold text-[#8a5a00]">Concept demo</span>
          </div>
          <h3 className="mt-4 text-lg font-semibold tracking-tight">{s.title}</h3>
          <p className="mt-1 text-[0.95rem] text-ink-2">{s.line}</p>
        </li>
      ))}
    </ul>
  );
}
