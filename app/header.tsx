"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Arrow, Brand } from "./icons";
import { serviceSpecs } from "./service-specs";
import { ServiceDiagram } from "./service-diagram";
import { ThemeToggle } from "./theme-toggle";

const featured = ["web", "custom-software", "product-brand", "search-growth", "mobile-apps"] as const;

export function Header({ home = "" }: { home?: string }) {
  const [menu, setMenu] = useState(false);
  const [services, setServices] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const serviceToggle = useRef<HTMLButtonElement>(null);
  const glassHighlight = useRef<HTMLSpanElement>(null);

  function highlightService(link: HTMLAnchorElement) {
    const highlight = glassHighlight.current;
    if (!highlight) return;
    highlight.style.setProperty("--glass-top", `${link.offsetTop}px`);
    highlight.style.setProperty("--glass-height", `${link.offsetHeight}px`);
    highlight.dataset.active = "true";
  }

  const clearHighlight = useCallback(() => {
    glassHighlight.current?.removeAttribute("data-active");
  }, []);

  const close = useCallback(() => {
    setMenu(false);
    setServices(false);
    clearHighlight();
  }, [clearHighlight]);

  useEffect(() => {
    function outside(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) close();
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [close]);

  return <header className="site-header" ref={header}
    onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) close(); }}
    onKeyDown={(e) => {
      if (e.key !== "Escape") return;
      if (services) { setServices(false); clearHighlight(); serviceToggle.current?.focus(); }
      else if (menu) { close(); toggle.current?.focus(); }
    }}>
    <div className="wrap header-inner"><Brand home={home} />
      <button type="button" className="menu-toggle" ref={toggle} aria-expanded={menu} aria-controls="primary-navigation"
        onClick={() => { setMenu(!menu); setServices(false); }}>{menu ? "Close" : "Menu"}</button>
      <nav id="primary-navigation" data-lenis-prevent aria-label="Main" className="site-nav" data-open={menu}>
        <a href={home ? "#work" : "/projects"} onClick={close}>Work</a>
        <div className="service-nav"
          onPointerEnter={(e) => { if (e.pointerType === "mouse" && matchMedia("(min-width: 881px)").matches) setServices(true); }}
          onPointerLeave={() => { if (matchMedia("(min-width: 881px)").matches && !header.current?.querySelector(".mega-panel :focus")) setServices(false); }}
          onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setServices(false); }}>
          <button ref={serviceToggle} className="service-toggle" type="button" aria-controls="service-panel" aria-expanded={services}
            onClick={(e) => { if (e.detail && matchMedia("(min-width: 881px) and (hover: hover)").matches) setServices(true); else setServices(!services); }}>
            Services <sup>{Object.keys(serviceSpecs).length}</sup></button>
          <div id="service-panel" className="mega-panel" hidden={!services}>
            <div className="mega-body"><div
              className="mega-links"
              onPointerLeave={(event) => {
                const focused = event.currentTarget.querySelector<HTMLAnchorElement>("a:focus-visible");
                if (focused) highlightService(focused);
                else clearHighlight();
              }}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) clearHighlight();
              }}
            >
              <span ref={glassHighlight} className="mega-glass-highlight" aria-hidden="true" />
              {featured.map((id) => (
                <a key={id} href={`${home}#service-${id}`} onClick={close}
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") highlightService(event.currentTarget);
                  }}
                  onFocus={(event) => highlightService(event.currentTarget)}
                >
                  <strong>{serviceSpecs[id].title}</strong>
                  <span>{serviceSpecs[id].copy}</span>
                </a>
              ))}
            </div><a className="mega-feature" href={home + "#services"} onClick={close}>
              <strong>View all services <Arrow /></strong>
              <span>Explore software, AI, robotics, design and growth.</span>
              <ServiceDiagram />
            </a></div>
          </div>
        </div>
        {[["Industries", "industries"], ["Process", "process"], ["About", "about"]].map(([label, id]) =>
          <a key={id} href={`${home}#${id}`} onClick={close}>{label}</a>)}
        <a className="mobile-inquiry" href={home + "#contact"} onClick={close}>Start a project <Arrow /></a>
      </nav><div className="header-actions"><ThemeToggle /><a className="button header-cta" href={home + "#contact"} onClick={close}><span>Start a project</span> <Arrow /></a></div>
    </div>
  </header>;
}
