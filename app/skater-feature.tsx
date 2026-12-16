import { Arrow } from "./icons";

export function SkaterFeature() {
  return (
    <section className="skater-feature" aria-labelledby="skater-feature-title">
      <div className="skater-feature-copy" data-reveal>
        <p className="eyebrow">Motion, made visible</p>
        <h2 id="skater-feature-title">Built to move.<br /><em>Made to ship.</em></h2>
        <p>A little of the energy behind ShipDev’s visual world: a clear line, a considered turn, and momentum carried all the way through.</p>
        <a href="#services" className="skater-feature-link">See what we build <Arrow /></a>
      </div>
      <div className="skater-feature-art">
        {/* eslint-disable-next-line @next/next/no-img-element -- Supplied transparent brand object used as a layered frame. */}
        <img className="skater-browser-frame" src="/Ship-dev-asset/Creative%20assests/Objects/Browser.png" alt="" width="1448" height="1086" />
        {/* eslint-disable-next-line @next/next/no-img-element -- Original transparent brand illustration created for the homepage. */}
        <img className="skater-character" src="/shipdev-skater.png" alt="ShipDev’s skater character carving a turn through a lime and fuchsia trail" width="1834" height="858" fetchPriority="high" />
      </div>
      <span className="skater-feature-index" aria-hidden="true">RINK COLLECTION · BRAND MOTION</span>
    </section>
  );
}
