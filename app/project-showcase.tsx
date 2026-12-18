"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { m, useReducedMotion } from "framer-motion";
import { email } from "./contact";
import { clientWork } from "./client-work";
import { Arrow } from "./icons";
import "./showcase.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);
const sectors = ["All", "Commerce", "Education"] as const;

function inquiry(title: string) {
  const subject = encodeURIComponent("A project like " + title);
  const body = encodeURIComponent(`Hi ShipDev,\n\nI saw your work for ${title}. I’d like to discuss a similar project.\n\nWhat we want to build: \nTarget launch: `);
  return `${email}?subject=${subject}&body=${body}`;
}

export function ProjectShowcase({ archive = false }: { archive?: boolean }) {
  const section = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState<typeof sectors[number]>("All");
  const reduced = useReducedMotion();
  const Title = archive ? "h1" : "h2";
  const Name = archive ? "h2" : "h3";
  const projects = archive ? clientWork.filter(p => filter === "All" || p.sector === filter) : clientWork.slice(0, 2);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      for (const card of section.current!.querySelectorAll(".folio-case")) {
        gsap.timeline({ scrollTrigger: { trigger: card, start: "top 92%", once: true } })
          .from(card.querySelector(".folio-rings"), { scale: .72, rotation: -16, opacity: 0, duration: 1.2, ease: "power3.out" })
          .from(card.querySelector(".folio-screen"), { yPercent: 14, opacity: .35, duration: .85, ease: "power3.out" }, .06)
          .from(card.querySelectorAll(".folio-copy > *"), { y: 14, opacity: .45, stagger: .055, duration: .5 }, .08);
      }
    });
    return () => media.revert();
  }, { scope: section, dependencies: [filter], revertOnUpdate: true });

  return <section ref={section} className="folio wrap" id="work" tabIndex={-1} aria-labelledby="folio-title">
    <div className="folio-head">
      <Title id="folio-title">{archive ? "Client projects" : "Selected work"}<sup>({String(projects.length).padStart(2, "0")})</sup></Title>
      {archive ? <div className="folio-filters" role="group" aria-label="Filter projects">
        {sectors.map(s => <m.button key={s} type="button" aria-pressed={s === filter}
          whileTap={reduced ? undefined : { scale: .95 }} onClick={() => setFilter(s)}>{s}</m.button>)}
      </div> : <a className="button" href="/projects"><span>View all projects</span><Arrow /></a>}
    </div>
    <span className="sr-only" role="status">{projects.length} projects shown</span>
    <div className="folio-list">
      {projects.map((p) => <article key={p.id} className="folio-case" data-client={p.id} aria-labelledby={p.id}>
        <div className="folio-copy">
          <p className="folio-type">{p.category}</p>
          <Name id={p.id}>{p.title}</Name>
          <p className="folio-story">{p.description}</p>
          <div className="folio-links">
            <a href={inquiry(p.title)} className="folio-start" aria-label={`Start a project like ${p.title}`}>Start a similar project <Arrow /></a>
            <a href={p.url} target="_blank" rel="noreferrer" aria-label={`Visit ${p.title} website`}>Visit site <Arrow /></a>
            {p.caseStudy && <a href={p.caseStudy} target="_blank" rel="noreferrer">Case study <Arrow /></a>}
          </div>
        </div>
        <div className="folio-art">
          <svg className="folio-rings" viewBox="0 0 800 600" aria-hidden="true" fill="none" stroke="currentColor">
            {Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx="400" cy="300" rx={420 + i * 16} ry={145 + i * 12} transform={`rotate(${-20 - i * 2} 400 300)`} />)}
          </svg>
          <div className="folio-screen">
            <m.a href={p.url} target="_blank" rel="noreferrer" aria-label={`Open ${p.title} in a new tab`}
              whileHover={reduced ? undefined : { scale: 1.025, y: -3 }} transition={{ duration: .35 }}>
              <span className="folio-bar" aria-hidden="true">{new URL(p.url).hostname.replace(/^www\./, "")}<Arrow /></span>
              <div className="folio-shot">
                {/* eslint-disable-next-line @next/next/no-img-element -- Pre-optimised local WebP previews for static export. */}
                <img src={p.image} alt={p.alt} width={p.width} height={p.height} loading={archive && projects[0] === p ? "eager" : "lazy"} />
              </div>
            </m.a>
          </div>
        </div>
      </article>)}
    </div>
    <div className="folio-end">
      {archive ? <><h2>What would you like to build?</h2><a className="button" href={email + "?subject=New%20project"}><span>Tell us about it</span><Arrow /></a></>
        : <a className="button glass-button" href="/projects"><span>Explore all {clientWork.length} projects</span><Arrow direction="right" /></a>}
    </div>
  </section>;
}
