"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ReactLenis, useLenis, type LenisRef } from "lenis/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, useSyncExternalStore, type ReactNode } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const motionQuery = "(prefers-reduced-motion: no-preference)";

function subscribeToMotion(callback: () => void) {
  const query = matchMedia(motionQuery);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function allowMotion() {
  return matchMedia(motionQuery).matches;
}

function updateScrollTrigger() {
  ScrollTrigger.update();
}

export function ScrollMotion({ children }: { children: ReactNode }) {
  const main = useRef<HTMLElement>(null);
  const smoothScroll = useRef<LenisRef>(null);
  const smooth = useSyncExternalStore(subscribeToMotion, allowMotion, () => false);
  useLenis(updateScrollTrigger);

  useGSAP(() => {
    const page = main.current;
    if (!page) return;

    const media = gsap.matchMedia();

    media.add(motionQuery, () => {
      function scrollToSection(event: MouseEvent) {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
          event.shiftKey || event.altKey || !(event.target instanceof Element)) return;
        const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
        if (!link?.hash) return;
        const target = document.getElementById(link.hash.slice(1));
        if (!target) return;

        const lenis = smoothScroll.current?.lenis;
        if (!lenis) return;

        event.preventDefault();
        if (location.hash !== link.hash) history.pushState(null, "", link.hash);
        const focusTarget = target instanceof HTMLDetailsElement ? target.querySelector("summary") : target;
        focusTarget?.focus({ preventScroll: true });
        // The browser may have repositioned the viewport before this click.
        lenis.resize();
        lenis.scrollTo(target);
      }
      window.addEventListener("click", scrollToSection);

      for (const group of page.querySelectorAll<HTMLElement>("[data-reveal]")) {
        if (group.getBoundingClientRect().top <= window.innerHeight * 0.86) continue;

        gsap.from(group, {
          y: 22,
          opacity: 0.86,
          duration: 0.62,
          ease: "power3.out",
          scrollTrigger: { trigger: group, start: "top 94%", once: true },
        });
      }

      for (const visual of page.querySelectorAll<HTMLElement>("[data-process-visual]")) {
        gsap.timeline({
          scrollTrigger: { trigger: visual, start: "top 88%", once: true },
        }).from(visual.querySelectorAll(".phase-element"), {
          opacity: 0,
          y: 9,
          stagger: 0.13,
          duration: 0.62,
          ease: "power3.out",
        }).from(visual.querySelectorAll(".phase-draw"), {
          strokeDashoffset: 1,
          stagger: 0.12,
          duration: 0.75,
          ease: "power2.out",
        }, 0.25);
      }

      const refresh = gsap.delayedCall(0.18, () => ScrollTrigger.refresh()).pause();
      const observer = new ResizeObserver(() => refresh.restart(true));
      observer.observe(page);

      return () => {
        window.removeEventListener("click", scrollToSection);
        observer.disconnect();
        refresh.kill();
      };
    });

    media.add("(min-width: 741px) and (prefers-reduced-motion: no-preference)", () => {
      const hero = page.querySelector(".hero");
      const image = hero?.querySelector(".hero-visual img");
      if (!hero || !image) return;

      gsap.fromTo(image, { scale: 1.1, yPercent: -1 }, {
        yPercent: 3.5,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: 0.5,
        },
      });
    });

    return () => media.revert();
  }, { scope: main });

  return <>
    {smooth && <ReactLenis root ref={smoothScroll} />}
    <main id="main-content" ref={main} tabIndex={-1}>{children}</main>
  </>;
}
