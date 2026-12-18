import { email as inbox } from "../../contact";
import type { Metadata } from "next";
import { Header } from "../../header";
import { Arrow } from "../../icons";
import { MotionSurface } from "../../motion";
import { ScrollMotion } from "../../scroll-motion";
import { StudioFooter } from "../../studio-footer";

const email = inbox + "?subject=Brand%20design%20inquiry";
const guide = "/Ship-dev-asset/Shipdev-Brand%20Guidelines.pdf";
const examples = [
  ["Web", "Digital experiences", "/Ship-dev-asset/Creative%20assests/Social%20Post/Web.png"],
  ["SaaS", "Product launch creative", "/Ship-dev-asset/Creative%20assests/Social%20Post/SaaS.png"],
  ["Branding", "Identity in the wild", "/Ship-dev-asset/Creative%20assests/Social%20Post/Branding.png"],
  ["App", "Mobile product creative", "/Ship-dev-asset/Creative%20assests/Social%20Post/App.png"],
];

export const metadata: Metadata = {
  title: "Brand Design — ShipDev Studio",
  description: "Brand identity, guidelines and digital design systems by ShipDev Studio.",
};

export default function BrandDesignPage() {
  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <div id="top" tabIndex={-1} /><Header home="/" />
    <MotionSurface>
      <ScrollMotion>
        <div className="brand-service-page">
          <section className="brand-service-hero">
            <div className="brand-service-hero-copy" data-reveal>
              <p className="eyebrow">Brand design</p>
              <h1>Make your product <em>feel like itself.</em></h1>
              <p>We shape clear, recognisable identities and digital design systems that carry from the first impression through to the product itself.</p>
              <a className="button" href={email}><span>Start a brand project</span><Arrow /></a>
            </div>
            <div className="brand-service-art" aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element -- Decorative 3D brand object supplied in the brand kit. */}
              <img className="brand-service-swatches" src="/Ship-dev-asset/Creative%20assests/Objects/Swatches.png" alt="" width="1402" height="1122" />
              {/* eslint-disable-next-line @next/next/no-img-element -- Decorative 3D brand object supplied in the brand kit. */}
              <img className="brand-service-pointer" src="/Ship-dev-asset/Creative%20assests/Objects/Pointer.png" alt="" width="1312" height="1199" />
            </div>
          </section>

          <section className="brand-service-intro wrap" data-reveal>
            <h2>One identity. Every touchpoint.</h2>
            <div>
              <p>From positioning and visual language to launch-ready assets, we build a coherent system your team can use—not just a logo to file away.</p>
              <ul className="brand-service-capabilities">
                <li>Brand strategy and positioning</li>
                <li>Visual identity and design systems</li>
                <li>Guidelines, templates and rollout</li>
                <li>Web, product and social applications</li>
              </ul>
            </div>
          </section>

          <section className="brand-service-examples wrap">
            <div className="brand-service-section-head" data-reveal>
              <h2>One system, across the work.</h2>
              <p>Digital and campaign examples from the ShipDev Studio identity—built around the same energetic lime, ink, forest and fuchsia palette.</p>
            </div>
            <div className="brand-example-grid">
              {examples.map(([label, caption, image]) => <figure className="brand-example" key={label}>
                {/* eslint-disable-next-line @next/next/no-img-element -- Supplied campaign artwork is displayed as a static design example. */}
                <img src={image} alt={`${label} design example from the ShipDev Studio brand kit`} width="1122" height="1402" loading="lazy" decoding="async" />
                <figcaption><strong>{label}</strong><span>{caption}</span></figcaption>
              </figure>)}
            </div>
          </section>

          <section className="brand-guide-section wrap" id="brand-guidelines">
            <div className="brand-guide-copy" data-reveal>
              <p className="eyebrow">Studio identity example</p>
              <h2>A brand system, made usable.</h2>
              <p>This is the ShipDev Studio brand guide: the visual rules, palette and creative direction behind the identity shown on this site.</p>
              <a className="button" href={guide} target="_blank" rel="noreferrer"><span>Open the guidelines PDF</span><Arrow /></a>
            </div>
            <div className="brand-guide-viewer">
              <iframe title="ShipDev Studio brand guidelines PDF example" src={`${guide}#view=FitH`} loading="lazy" />
              <a className="brand-guide-fallback" href={guide} target="_blank" rel="noreferrer">PDF not appearing? Open the brand guide <Arrow /></a>
            </div>
          </section>

          <section className="brand-service-cta wrap" data-reveal>
            <div>
              <p className="eyebrow">Ready to define your brand?</p>
              <h2>Let’s build a system your team can ship with.</h2>
            </div>
            <a className="button" href={email}><span>Talk to the studio</span><Arrow /></a>
          </section>
        </div>
      </ScrollMotion>
    </MotionSurface>
    <StudioFooter home="/" brief={email} call={email} />
  </>;
}
