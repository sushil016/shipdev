import { address, email } from "./contact";
import { CookiePreferences } from "./cookie-preferences";
import { Arrow, Brand } from "./icons";
import { LineIcon } from "./project-overview";

const handle = "shipdev";
const profiles = [
  ["LinkedIn", "linkedin", `https://www.linkedin.com/company/${handle}/`],
  ["X", "x", `https://x.com/${handle}`],
  ["GitHub", "github", `https://github.com/${handle}`],
  ["Instagram", "instagram", `https://www.instagram.com/${handle}/`],
  ["Behance", "behance", `https://www.behance.net/${handle}`],
];
const groups = [
  { title: "Learn", links: [["About","about"],["How we work","process"],["Enterprise standards","standards"],["Technical help","solutions"],["FAQs","faq"]] },
  { title: "Explore", links: [["Home","top"],["Work","work"],["Services","services"],["Industries","industries"],["Contact","contact"]] },
];
const reviewsUrl = "https://www.google.com/maps/search/?api=1&query=ShipDev%20Studio%20shipdevstudio.com";

function GoogleMark() {
  return <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <path fill="#4285F4" d="M21.8 12.2c0-.7-.1-1.4-.2-2.1H12v4h5.5a4.8 4.8 0 0 1-2 3.1v2.6h3.3c1.9-1.8 3-4.4 3-7.6Z"/>
    <path fill="#34A853" d="M12 22c2.7 0 5.1-.9 6.8-2.4l-3.3-2.6c-.9.6-2.1 1-3.5 1a6 6 0 0 1-5.7-4.1H3v2.7A10.1 10.1 0 0 0 12 22Z"/>
    <path fill="#FBBC05" d="M6.3 13.9a6 6 0 0 1 0-3.8V7.4H3a10 10 0 0 0 0 9.2Z"/>
    <path fill="#EA4335" d="M12 6c1.6 0 3 .5 4.1 1.6l3-3A10 10 0 0 0 3 7.4l3.3 2.7A6 6 0 0 1 12 6Z"/>
  </svg>;
}

export function StudioFooter({ brief, call, home = "" }: { home?: string; brief: string; call: string }) {
  return <footer className="studio-footer"><div className="footer-frame">
    <nav className="social-rail" aria-label="Social profiles">{profiles.map(([label, icon, url]) =>
      <a key={icon} href={url} aria-label={`ShipDev on ${label}`} title={label}>
        {/* eslint-disable-next-line @next/next/no-img-element -- Small local monochrome brand icon. */}
        <img src={`/social/${icon}.svg`} width="17" height="17" alt="" loading="lazy"/>
      </a>)}</nav>
    <a className="back-top" href="#top">Sh*t I’ve gone too far, send me back up <span aria-hidden="true">👆</span></a>
    <div className="footer-surface"><div className="footer-layout">
      <div className="footer-invite"><h2>Do you like<br/>what you see?</h2><div className="footer-actions">
        <a className="button" href={brief}><span>Start a project</span><Arrow/></a>
        <a className="review-badge" href={reviewsUrl} aria-label="Find ShipDev Studio on Google Maps for reviews"><small>Google reviews</small><span><GoogleMark/><span aria-hidden="true">☆ ☆ ☆ ☆ ☆</span></span></a>
      </div></div>
      {groups.map(group => <nav key={group.title} aria-label={`Footer ${group.title}`}><h3>{group.title}</h3>{group.links.map(([name,id]) => <a key={id} href={id === "work" ? "/projects" : `${home}#${id}`}>{name}{id==="work" && <small className="work-tag">NEW</small>}</a>)}</nav>)}
      <div className="reach-studio"><h3>Get in touch</h3>
        <a href={call}><LineIcon name="chat"/>Request a call</a>
        <a href={email}><LineIcon name="mail"/>{address}</a>
        <a href={brief}><LineIcon name="terminal"/>Send a project brief</a>
      </div>
    </div><div className="footer-statement">Crafting for the web</div>
    <nav className="legal-links" aria-label="Trust and legal">
      <a href="/trust">Trust &amp; legal <Arrow /></a>
      <a href="/trust/privacy">Privacy</a>
      <a href="/trust/cookies">Cookies</a>
      <a href="/trust/terms">Terms</a>
      <a href="/trust/refunds">Cancellations &amp; refunds</a>
      <a href="/trust#contracts">Contracts</a>
      <a href="/trust/noc">Handover &amp; NOC</a>
    </nav>
    <div className="footer-colophon"><Brand home={home}/><span>© ShipDev Studio {new Date().getUTCFullYear()}</span><span>Web design &amp; development</span><span>All rights reserved</span><CookiePreferences /></div></div>
  </div></footer>;
}
