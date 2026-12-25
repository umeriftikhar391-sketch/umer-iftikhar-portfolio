import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";
import Motion from "@/components/Motion";
import { SITE } from "@/lib/site";
import { JsonLd, businessSchema, personSchema, websiteSchema } from "@/lib/schema";

// Self-hosted variable fonts (no Google Fonts request at build or runtime). Licence: app/fonts/OFL.txt
const display = localFont({ src: "./fonts/funnel-display-latin-variable.woff2", variable: "--font-funnel-display", display: "swap", weight: "300 800",
  // Tight vertical metrics so highlight fills (.mark) hug the letters instead of covering the line above.
  declarations: [{ prop: "ascent-override", value: "86%" }, { prop: "descent-override", value: "20%" }, { prop: "line-gap-override", value: "0%" }] });
const body = localFont({ src: "./fonts/funnel-sans-latin-variable.woff2", variable: "--font-funnel-sans", display: "swap", weight: "300 800" });
const mono = localFont({ src: "./fonts/geist-mono-latin-variable.woff2", variable: "--font-geist-mono", display: "swap", weight: "100 900", preload: false });

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "GTM-59B86S87"; // same container as the live site
const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || ""; // optional; leave empty if the Pixel runs inside GTM
// "lazyOnload" loads GTM (and the Pixel/Clarity/Bing tags inside it) after the page has loaded: much better
// mobile performance, but visitors who leave within ~1-2s may not record a pageview.
// Set NEXT_PUBLIC_GTM_STRATEGY=afterInteractive to load it immediately, as the current site does.
const GTM_STRATEGY = process.env.NEXT_PUBLIC_GTM_STRATEGY === "afterInteractive" ? "afterInteractive" : "lazyOnload";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Umer Iftikhar | Performance Marketing Specialist & Web Developer", template: "%s" },
  description: "Performance marketing specialist and web developer helping brands grow revenue with Meta Ads, Google Ads, SEO, Shopify, analytics and conversion-focused websites.",
  icons: { icon: [{ url: "/favicon.svg", type: "image/svg+xml" }, { url: "/favicon.ico", sizes: "32x32" }], apple: "/apple-icon.png" },
  openGraph: { type: "website", siteName: SITE.name, locale: "en_US" },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#141414", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`} data-scroll-behavior="smooth">
      <head>
        <Script id="gtm" strategy={GTM_STRATEGY}>{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}</Script>
        {META_PIXEL_ID && (
          <Script id="meta-pixel" strategy={GTM_STRATEGY}>{`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${META_PIXEL_ID}');fbq('track','PageView');`}</Script>
        )}
      </head>
      <body>
        <noscript>
          <iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`} height="0" width="0" style={{ display: "none", visibility: "hidden" }} title="GTM" />
        </noscript>
        <JsonLd data={[personSchema(), businessSchema(), websiteSchema()]} />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <MobileBar />
        <Motion />
      </body>
    </html>
  );
}
