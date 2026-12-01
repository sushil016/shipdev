import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "lenis/dist/lenis.css";
import "./globals.css";
import "./studio.css";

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
    <html lang="en" data-type="service">
      <body className={bricolage.variable}>{children}</body>
    </html>
  );
}
