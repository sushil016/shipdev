"use client";

import { useState } from "react";

const tools = [
  ["React", "react"], ["Next.js", "nextdotjs"], ["TypeScript", "typescript"],
  ["Node.js", "nodedotjs"], ["Python", "python"], ["PostgreSQL", "postgresql"],
  ["Redis", "redis"], ["Docker", "docker"], ["Kubernetes", "kubernetes"],
  ["Terraform", "terraform"], ["Google Cloud", "googlecloud"], ["Stripe", "stripe"],
];

export function TechMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <section className="toolband wrap" aria-labelledby="tech-title">
      <div className="toolband-heading">
        <h2 className="eyebrow" id="tech-title">What we build with</h2>
        <button type="button" className="toolband-toggle" onClick={() => setPaused(!paused)}>
          {paused ? "Resume scrolling" : "Pause scrolling"}
        </button>
      </div>
      <div className="toolband-window" data-paused={paused}>
        <div className="toolband-track">
          {[false, true].map((duplicate) => (
            <ul key={String(duplicate)} className="toolband-list chips" aria-hidden={duplicate || undefined}>
              {tools.map(([label, logo]) => (
                <li key={logo}>
                  <span className="tool-chip">
                    {/* eslint-disable-next-line @next/next/no-img-element -- Small, locally hosted vector logos. */}
                    <img src={`/tech/${logo}.svg`} alt="" width={19} height={19} />
                    {label}
                  </span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
