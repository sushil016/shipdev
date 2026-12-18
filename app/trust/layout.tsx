import type { ReactNode } from "react";
import { Header } from "../header";
import { StudioFooter } from "../studio-footer";
import { email } from "../contact";
import "./trust.css";

export const metadata = {
  title: "Trust & legal — ShipDev Studio",
  description: "Browse ShipDev Studio policies, sample client agreements and handover documents.",
  robots: { index: false },
  openGraph: { title: "Trust & legal — ShipDev Studio", description: "Policies and client documents for review." },
};

export default function TrustLayout({ children }: { children: ReactNode }) {
  return <>
    <div id="top" tabIndex={-1} />
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Header home="/" />
    <main className="trust wrap" id="main-content" tabIndex={-1}>{children}</main>
    <StudioFooter home="/" brief={email + "?subject=Project%20brief"} call={email + "?subject=Discovery%20call"} />
  </>;
}
