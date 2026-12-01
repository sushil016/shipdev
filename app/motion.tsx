"use client";

import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";
import { useId, useState, type ReactNode } from "react";
import type { DisclosureItem } from "./site-content";

const easeOut = [0.22, 1, 0.36, 1] as const;

export function MotionSurface({ children }: { children: ReactNode }) {
  return <LazyMotion features={domAnimation} strict>{children}</LazyMotion>;
}

export function ProjectCard({ children, headingId }: { children: ReactNode; headingId: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <m.article
      className="project"
      aria-labelledby={headingId}
      whileHover={reduceMotion ? undefined : { y: -5 }}
      transition={{ duration: 0.3, ease: easeOut }}
    >
      {children}
    </m.article>
  );
}

export function DisclosureList({
  items,
  variant,
}: {
  items: DisclosureItem[];
  variant: "services" | "solutions" | "faq";
}) {
  const listId = useId();
  const reduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <div className={`disclosures disclosures--${variant}`}>
      {items.map(({ id, title, summary, detail }) => {
        const expanded = activeId === id;
        const panelId = `${listId}-${id}`;

        return (
          <m.article
            className="disclosure"
            key={id}
            data-expanded={expanded}
            whileHover={variant === "services" && !reduceMotion ? { scale: 1.012 } : undefined}
            transition={{ duration: 0.24, ease: easeOut }}
          >
            <h3>
              <m.button
                className="disclosure-trigger"
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                whileTap={reduceMotion ? undefined : { scale: 0.99 }}
                onClick={() => setActiveId((currentId) => currentId === id ? null : id)}
              >
                <span>{title}</span>
                <m.span
                  className="disclosure-icon"
                  aria-hidden="true"
                  whileHover={reduceMotion ? undefined : { scale: 1.09 }}
                  animate={{ rotate: expanded && !reduceMotion ? 90 : 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.24, ease: easeOut }}
                />
              </m.button>
            </h3>
            {summary ? <p className="disclosure-summary">{summary}</p> : null}
            <m.div
              className="disclosure-panel"
              id={panelId}
              aria-hidden={!expanded}
              initial={false}
              animate={{ height: expanded ? "auto" : 0, opacity: expanded ? 1 : 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.28, ease: easeOut }}
            >
              <p>{detail}</p>
            </m.div>
          </m.article>
        );
      })}
    </div>
  );
}
