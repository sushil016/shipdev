import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "lenis/dist/lenis.css";
import "./globals.css";
import "./studio.css";
import "./theme.css";

const bricolage = localFont({
  src: "./fonts/bricolage-grotesque.woff2",
  variable: "--font-bricolage",
  weight: "200 800",
  display: "swap",
});

const description =
  "ShipDev Studio designs, builds, and maintains websites, mobile apps, and custom software, from first releases to AI integrations and ongoing support.";

export const metadata: Metadata = {
  title: "ShipDev Studio — Websites, Apps & Custom Software",
  description,
  icons: {
    icon: [{ url: "/Ship-dev-asset/Final%20Logo/Cropped%20logo/icon.png", type: "image/png" }],
  },
  openGraph: {
    title: "ShipDev Studio — Websites, Apps & Custom Software",
    description,
    type: "website",
  },
  other: {
    "page-type": "service",
    "site-kind": "other",
  },
};

export const viewport: Viewport = { themeColor: "#0e0f10" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-type="service" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `(function(){var t;try{t=localStorage.getItem('shipdev-theme')}catch(e){}if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme:light)').matches?'light':'dark';document.documentElement.dataset.theme=t})()` }} />
      </head>
      <body className={bricolage.variable}>{children}</body>
    </html>
  );
}
