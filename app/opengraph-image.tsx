import { ImageResponse } from "next/og";

export const alt = "Umer Iftikhar, Performance Marketing Specialist & Web Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#141414", padding: 72, fontFamily: "sans-serif", position: "relative" }}>
        <div style={{ position: "absolute", right: -160, top: -160, width: 620, height: 620, borderRadius: 999, background: "radial-gradient(circle, rgba(229,57,53,.55), rgba(229,57,53,0) 70%)" }} />
        <div style={{ display: "flex", fontSize: 44, fontWeight: 800, letterSpacing: -2, color: "#f5f2ec" }}>Umer<span style={{ color: "#e53935" }}>.</span></div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 112, fontWeight: 800, letterSpacing: -6, lineHeight: 0.92, color: "#f5f2ec", display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
            <span>Paid ads that</span>
            <span style={{ background: "#d32f2f", color: "#ffffff", borderRadius: 14, padding: "4px 18px 14px", marginTop: 10 }}>pay you back.</span>
          </div>
          <div style={{ marginTop: 28, fontSize: 30, color: "#d8d3c9" }}>Meta Ads · Google Ads · SEO · Shopify · Next.js · GA4</div>
        </div>
      </div>
    ),
    size
  );
}
