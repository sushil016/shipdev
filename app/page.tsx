import type { ReactNode } from "react";
import { ProcessVisual } from "./process-visual";
import { StudioTeam } from "./studio-team";
import { ProjectOverview } from "./project-overview";
import { StudioFooter } from "./studio-footer";
import { Header } from "./header";
import { Arrow } from "./icons";
import { DisclosureList, MotionSurface, ProjectCard } from "./motion";
import { ScrollMotion } from "./scroll-motion";
import { industries, questions, solutions } from "./site-content";
import { serviceSpecs } from "./service-specs";
import { clientWork } from "./client-work";
import { stages, standards } from "./delivery";
import { ServiceDirectory } from "./service-directory";
import { TechMarquee } from "./tech-marquee";
import { SkaterFeature } from "./skater-feature";

const email = "mailto:contact@shipdev.in";
const call = email + "?subject=Discovery%20call";
const brief = email + "?subject=Project%20brief&body=What%20we%20want%20to%20build%3A%0A%0AWhat%20we%20have%20today%3A%0A%0ATarget%20timing%3A%0A";

function Action({ href, children, secondary = false }: { href: string; children: ReactNode; secondary?: boolean }) {
  return <a className={secondary ? "button glass-button" : "button"} href={href}><span>{children}</span><Arrow /></a>;
}

function SectionHeading({ label, title, children }: { label: string; title: ReactNode; children?: ReactNode }) {
  return <div className="section-head" data-reveal><p className="eyebrow">{label}</p><h2>{title}</h2>{children}</div>;
}

export default function Home() {
  return <>
    <div id="top" tabIndex={-1} /><a className="skip-link" href="#main-content">Skip to content</a>
    <Header /><MotionSurface><ScrollMotion>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-visual" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element -- Supplied transparent ShipDev mascot layered inside the brand browser frame. */}
          <img className="hero-skater" src="/shipdev-skater.png" alt="" width="1834" height="858" fetchPriority="high" />
        </div>
        <div className="hero-copy">
          <p className="eyebrow">Enterprise software engineering</p>
          <h1 id="hero-title"><span>We build the software<br /> your business runs on</span></h1>
          <p>Custom platforms, AI and robotics systems engineered to enterprise standards, delivered into your own cloud and repositories.</p>
          <div className="hero-actions"><Action href={call}>Book a free discovery call</Action><Action secondary href="#services">See what we build</Action></div>
        </div>
        <dl className="hero-terms">
          <div><dt>Secure by design</dt><dd>Access, data, audit</dd></div>
          <div><dt>Your IP</dt><dd>From the first commit</dd></div>
          <div><dt>Two-week</dt><dd>Release cadence</dd></div>
        </dl>
        <div className="hero-strip">{["SaaS platforms","Custom software","AI agents & RAG","Robotics software","MVPs in 3–4 weeks","iOS & Android apps","Web platforms","Codebase rescue"].map(tag => <span key={tag}>{tag}</span>)}</div>
      </section>

      <SkaterFeature />
      <ProjectOverview />
      <TechMarquee />

      <section className="section wrap" id="services" tabIndex={-1}>
        <SectionHeading label="What we build" title={<>Software first. <em>AI, robotics, design and SEO when the product needs them.</em></>}>
          <p>Most projects are a web app, a SaaS platform or an AI feature. Design and SEO happen in the same repository, by people in the same stand-up.</p>
        </SectionHeading>
        <ServiceDirectory>{Object.entries(serviceSpecs).map(([id, spec]) =>
          <details key={id} id={`service-${id}`} className="service-entry" name="service-directory">
            <summary>
              {/* eslint-disable-next-line @next/next/no-img-element -- Supplied brand service icon; small SVG keeps the list lightweight. */}
              <img className="service-brand-icon" src={`/Ship-dev-asset/Creative%20assests/Icons/Lime/SVG/${spec.icon}.svg`} alt="" width="64" height="64" loading="lazy" />
              <h3>{spec.title}</h3><Arrow />
            </summary>
            <div className="service-description"><div className="service-description-copy"><p>{spec.copy}</p><ul>{spec.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
              <div className="chips">{spec.tools.map(tool => <span key={tool}>{tool}</span>)}</div>
              {id === "product-brand" && <a className="service-page-link" href="/services/brand-design/">Explore brand design <Arrow /></a>}
            </div>
              {/* eslint-disable-next-line @next/next/no-img-element -- Supplied transparent 3D brand sticker artwork. */}
              <img className="service-sticker" src={`/Ship-dev-asset/Creative%20assests/Objects/${spec.sticker}.png`} alt="" width="320" height="240" loading="lazy" decoding="async" />
            </div>
          </details>
        )}</ServiceDirectory>
      </section>

      <section className="section wrap" id="work" tabIndex={-1}>
        <SectionHeading label="Selected work" title="Client projects" />
        <div className="featured-work">{clientWork.map(project => (
          <ProjectCard key={project.id} headingId={project.id}>
            <div className="project-media media-slot">
              {/* eslint-disable-next-line @next/next/no-img-element -- Local project previews with a reserved media aspect ratio. */}
              <img src={project.image} alt={project.alt} width={project.width} height={project.height} loading="lazy" decoding="async" />
            </div>
            <div className="project-meta">
              <span>{project.category}</span>
              <h3 id={project.id}>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-actions">
                <a href={project.url} aria-label={`Visit the ${project.title} website`}>Visit website <Arrow /></a>
                {project.caseStudy && <a href={project.caseStudy}>Read the case study <Arrow /></a>}
              </div>
            </div>
          </ProjectCard>
        ))}</div>
      </section>

      <section className="section wrap" id="standards" tabIndex={-1}>
        <SectionHeading label="Enterprise standards" title="The standard your critical systems deserve">
          <p>Included in every engagement, whether it is a new platform, a modernisation programme or an AI rollout.</p>
        </SectionHeading>
        <div className="standards">{standards.map(group => <article className="service-card" key={group.title}>
          <h3>{group.title}</h3><p>{group.intro}</p><dl>{group.items.map(([title, body]) => <div key={title}><dt>{title}</dt><dd>{body}</dd></div>)}</dl>
        </article>)}</div>
        <div className="hero-actions"><Action href={call}>Request a discovery call</Action><Action secondary href="#process">How we work</Action></div>
      </section>

      <section className="section" id="process" tabIndex={-1}><div className="wrap">
        <div className="section-head" data-reveal><h2>How it works</h2><p>It starts with a conversation, then a plan you can hold us to.</p></div>
        <ol className="phases">{stages.map(([title, milestone, description], i) => <li key={title}>
          <ProcessVisual index={i} /><p className="milestone">{milestone}</p><h3>{title}</h3><p>{description}</p>
        </li>)}</ol>
      </div></section>

      <section id="about" className="section wrap" tabIndex={-1}>
        <div className="team-head">
          <SectionHeading label="Executive ownership" title="Meet the people behind ShipDev Studio" />
          <div className="team-intro">
            <p>Your project lead works directly with your team from discovery through production. Together, we decide what to build, what to keep, and what it will take.</p>
            <Action href={call}>Talk to the studio</Action>
          </div>
        </div>
        <StudioTeam />
      </section>
      <section className="section wrap" id="industries" tabIndex={-1}>
        <SectionHeading label="Industries" title={<>Built for the way <em>your industry works</em></>}>
          <p>Founders shipping a first product, SaaS teams scaling one, and established businesses replacing the spreadsheets and legacy systems they have outgrown.</p>
        </SectionHeading>
        <ul className="industry-tags">{industries.map(industry => <li key={industry.title}>{industry.title}</li>)}</ul>
      </section>
      <section className="section wrap" id="solutions" tabIndex={-1}>
        <SectionHeading label="Technical help" title="Engineering problems we get called in for" /><DisclosureList items={solutions} variant="solutions" />
      </section>
      <section className="section" id="faq" tabIndex={-1}><div className="wrap faq-inner">
        <div className="section-head" data-reveal><p className="eyebrow">FAQ</p><h2>Common questions</h2><p>Cost, timelines, ownership and how projects run.</p>
          <Action href={call}>Request a discovery call</Action></div><DisclosureList items={questions} variant="faq" />
      </div></section>
      <section className="section wrap contact" id="contact" tabIndex={-1}>
        <SectionHeading label="Get in touch" title="Tell us what you need built."><p>Your inquiry goes straight to the studio. Start with a call, send a project brief or write to the team.</p></SectionHeading>
        <div className="contact-options">{[
          ["Request a discovery call","Arrange a working session to talk through your plans.",call],
          ["Send a project brief","Tell us what you are building, what exists today and your target timing.",brief],
          ["contact@shipdev.in","For NDAs, procurement and general inquiries.",email],
          ["Send a message","A short note, straight to the team.",email + "?subject=Message%20for%20ShipDev%20Studio"],
        ].map(([label, body, href]) => <a key={label} href={href}><h3>{label} <Arrow /></h3><p>{body}</p></a>)}</div>
      </section>
    </ScrollMotion></MotionSurface><StudioFooter brief={brief} call={call} />
  </>;
}
