"use client";

import { useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export function ThemeToggle() {
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const system = matchMedia("(prefers-color-scheme: light)");
    function followSystem() {
      let saved: string | null = null;
      try { saved = localStorage.getItem("shipdev-theme"); } catch { /* System preference works without storage. */ }
      const theme = saved === "light" || saved === "dark" ? saved : system.matches ? "light" : "dark";
      document.documentElement.dataset.theme = theme;
      document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "light" ? "#f7f8f3" : "#0e0f10");
    }
    followSystem();
    system.addEventListener("change", followSystem);
    window.addEventListener("storage", followSystem);
    return () => {
      system.removeEventListener("change", followSystem);
      window.removeEventListener("storage", followSystem);
    };
  }, []);

  useGSAP((_, contextSafe) => {
    const control = button.current;
    if (!control || !contextSafe) return;
    const toggle = contextSafe(() => {
    const theme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("shipdev-theme", theme); } catch { /* Apply the choice for this visit. */ }
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "light" ? "#f7f8f3" : "#0e0f10");
    if (matchMedia("(prefers-reduced-motion: no-preference)").matches) {
      gsap.fromTo(control.querySelectorAll("svg"), { rotation: -60, scale: .8 }, {
        rotation: 0, scale: 1, duration: .35, ease: "power2.out", overwrite: true,
      });
    }
    });
    control.addEventListener("click", toggle);
    return () => control.removeEventListener("click", toggle);
  }, { scope: button });

  return <button ref={button} className="theme-toggle" type="button">
    <span className="theme-to-light">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg>
      <span className="sr-only">Switch to light mode</span>
    </span>
    <span className="theme-to-dark">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M20.5 14.5A9 9 0 0 1 9.5 3.5a9 9 0 1 0 11 11Z"/></svg>
      <span className="sr-only">Switch to dark mode</span>
    </span>
  </button>;
}
