// Tiny decorative SVG/CSS loops for the services bento. aria-hidden, no JS of their own, paused by reduced-motion CSS.
// Animations only run while the card is on screen (Motion.tsx toggles data-on); transforms/opacity only where possible.
import type { Service } from "@/lib/site";

const RED = "var(--color-brand)";
const INK = "var(--color-ink)";

export default function Vignette({ kind }: { kind: Service["vignette"] }) {
  return (
    <div className="vig" data-anim aria-hidden="true">
      {kind === "meta" && (
        <svg viewBox="0 0 300 120">
          {[0, 1, 2].map((i) => (
            <circle key={i} cx="150" cy="60" r="54" fill="none" stroke={RED} strokeWidth="1.5" vectorEffect="non-scaling-stroke" className="vig-ring" style={{ animation: `vig-pulse 3s ${i}s ease-out infinite` }} />
          ))}
          <circle cx="150" cy="60" r="7" fill={RED} />
          {[[70, 34], [232, 40], [90, 92], [214, 88], [40, 64], [262, 70]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="4.5" fill={INK} opacity={0.18 + (i % 3) * 0.2} />
          ))}
        </svg>
      )}
      {kind === "google" && (
        <div className="absolute inset-0 grid place-items-center px-6">
          <div className="flex h-10 w-full max-w-[240px] items-center gap-2 rounded-full bg-white px-4 ring-1 ring-line">
            <svg width="14" height="14" viewBox="0 0 20 20" fill="none"><circle cx="8.5" cy="8.5" r="6" stroke={INK} strokeWidth="2" /><path d="M13 13l5 5" stroke={INK} strokeWidth="2" strokeLinecap="round" /></svg>
            <span className="relative flex h-4 w-[62%] items-center">
              <span className="h-2.5 w-full origin-left rounded bg-ink/15" style={{ animation: "vig-type 4.5s steps(14) infinite" }} />
              <span className="absolute inset-0" style={{ animation: "vig-caret 4.5s steps(14) infinite" }}>
                <span className="absolute left-0 top-0 h-4 w-[2px] bg-brand" style={{ animation: "vig-blink 1s steps(1) infinite" }} />
              </span>
            </span>
          </div>
        </div>
      )}
      {kind === "seo" && (
        <svg viewBox="0 0 300 120">
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <rect key={i} x={50 + i * 30} y={20} width="16" height="84" rx="4" fill={i === 6 ? RED : INK} opacity={i === 6 ? 1 : 0.15 + i * 0.08}
              style={{ transformOrigin: `${58 + i * 30}px 104px`, animation: `vig-bar 3.2s ${i * 0.15}s ease-in-out infinite` }} />
          ))}
        </svg>
      )}
      {kind === "web" && (
        <svg viewBox="0 0 300 120">
          <rect x="60" y="16" width="180" height="88" rx="10" fill="#fff" stroke="var(--color-line)" />
          <circle cx="74" cy="28" r="3" fill={RED} /><circle cx="84" cy="28" r="3" fill={INK} opacity=".2" /><circle cx="94" cy="28" r="3" fill={INK} opacity=".2" />
          <rect x="74" y="46" width="90" height="10" rx="3" fill={INK} />
          <rect x="74" y="62" width="130" height="6" rx="3" fill={INK} opacity=".2" />
          <rect x="74" y="80" width="54" height="14" rx="7" fill={RED} style={{ animation: "vig-bounce 2.4s ease-in-out infinite" }} />
        </svg>
      )}
      {kind === "shopify" && (
        <svg viewBox="0 0 300 120">
          {[0, 1, 2].map((i) => (
            <rect key={i} x={138 + (i - 1) * 16} y="10" width="12" height="12" rx="3" fill={i === 1 ? RED : INK} opacity={i === 1 ? 1 : 0.35}
              style={{ animation: `vig-drop 2.7s ${i * 0.9}s ease-in infinite` }} />
          ))}
          <path d="M104 64h92l-10 36h-72z" fill="#fff" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
          <path d="M92 52h14l6 12" stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round" />
          <circle cx="124" cy="108" r="5" fill={INK} /><circle cx="176" cy="108" r="5" fill={INK} />
        </svg>
      )}
      {kind === "analytics" && (
        <svg viewBox="0 0 300 120">
          <path d="M30 96h240" stroke="var(--color-line)" />
          <path d="M30 90 L75 78 L115 84 L155 58 L195 64 L235 34 L270 26" fill="none" stroke={RED} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
            strokeDasharray="260" style={{ animation: "vig-draw 3.6s var(--ease-out-expo) infinite alternate" }} />
          <circle cx="270" cy="26" r="5" fill={RED} />
        </svg>
      )}
      {kind === "cro" && (
        <svg viewBox="0 0 300 120">
          <path d="M70 14h160l-50 48v40l-60 0v-40z" fill="none" stroke={INK} strokeWidth="1.5" opacity=".35" strokeLinejoin="round" />
          {[0, 1, 2, 3].map((i) => (
            <circle key={i} cx={130 + (i % 2) * 40} cy="10" r="5" fill={i === 3 ? RED : INK} opacity={i === 3 ? 1 : 0.4}
              style={{ animation: `vig-drop 2.8s ${i * 0.7}s ease-in infinite` }} />
          ))}
        </svg>
      )}
      {kind === "ai" && (
        <svg viewBox="0 0 300 120">
          {[[60, 60], [150, 30], [150, 90], [240, 60]].map(([x, y], i) => (
            <rect key={i} x={x - 16} y={y - 12} width="32" height="24" rx="7" fill={i === 3 ? RED : "#fff"} stroke={INK} strokeOpacity=".3" />
          ))}
          {["M76 60C110 60 110 30 134 30", "M76 60C110 60 110 90 134 90", "M166 30C200 30 200 60 224 60", "M166 90C200 90 200 60 224 60"].map((d, i) => (
            <path key={i} d={d} fill="none" stroke={RED} strokeWidth="1.6" strokeDasharray="4 4" style={{ animation: "vig-flow 1s linear infinite" }} />
          ))}
        </svg>
      )}
    </div>
  );
}
