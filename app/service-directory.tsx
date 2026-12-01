"use client";

import { useEffect, useRef, type ReactNode } from "react";

const openDelay = 180;
const closeDelay = 120;

export function ServiceDirectory({ children }: { children: ReactNode }) {
  const preview = useRef<HTMLDetailsElement | null>(null);
  const pending = useRef<HTMLDetailsElement | null>(null);
  const dismissed = useRef<HTMLDetailsElement | null>(null);
  const opening = useRef<ReturnType<typeof setTimeout>>(undefined);
  const closing = useRef<ReturnType<typeof setTimeout>>(undefined);

  function cancelOpening() {
    clearTimeout(opening.current);
    pending.current = null;
  }

  useEffect(() => {
    function dismiss(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      dismissed.current = preview.current ?? pending.current;
      cancelOpening();
      clearTimeout(closing.current);
      if (preview.current) preview.current.open = false;
      preview.current = null;
    }

    function openLinkedService(hash: string) {
      const row = document.getElementById(hash.slice(1));
      if (!(row instanceof HTMLDetailsElement) || !row.classList.contains("service-entry")) return;
      cancelOpening();
      clearTimeout(closing.current);
      preview.current = null;
      row.open = true;
    }

    function syncHash() {
      openLinkedService(window.location.hash);
    }

    function followLink(event: MouseEvent) {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (!(event.target instanceof Element)) return;
      const anchor = event.target.closest<HTMLAnchorElement>('a[href^="#service-"]');
      if (anchor) openLinkedService(anchor.hash);
    }
    syncHash();
    window.addEventListener("hashchange", syncHash);
    document.addEventListener("click", followLink);
    document.addEventListener("keydown", dismiss);
    return () => {
      clearTimeout(opening.current);
      clearTimeout(closing.current);
      window.removeEventListener("hashchange", syncHash);
      document.removeEventListener("click", followLink);
      document.removeEventListener("keydown", dismiss);
    };
  }, []);

  return (
    <div
      className="service-grid"
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse" || !(event.target instanceof Element)) return;
        const row = event.target.closest(".service-entry");
        if (row === preview.current) clearTimeout(closing.current);
        if (!(row instanceof HTMLDetailsElement) || row.open || row === pending.current ||
          row === dismissed.current || !event.target.closest("summary")) return;

        cancelOpening();
        pending.current = row;
        opening.current = setTimeout(() => {
          pending.current = null;
          row.open = true;
          preview.current = row;
        }, openDelay);
      }}
      onPointerOut={(event) => {
        if (event.pointerType !== "mouse" || !(event.target instanceof Element)) return;
        const row = event.target.closest(".service-entry");
        if (!(row instanceof HTMLDetailsElement) || (event.relatedTarget instanceof Node && row.contains(event.relatedTarget))) return;
        if (row === dismissed.current) dismissed.current = null;
        if (row === pending.current) cancelOpening();
        if (row !== preview.current) return;

        clearTimeout(closing.current);
        closing.current = setTimeout(() => {
          if (preview.current !== row) return;
          row.open = false;
          preview.current = null;
        }, closeDelay);
      }}
      onClick={(event) => {
        if (!(event.target instanceof Element)) return;
        const row = event.target.closest("summary")?.parentElement;
        if (!(row instanceof HTMLDetailsElement)) return;

        cancelOpening();
        dismissed.current = row;
        if (row !== preview.current) return;
        clearTimeout(closing.current);

        // A pointer click keeps the preview open after the pointer leaves.
        if (event.detail > 0) event.preventDefault();
        preview.current = null;
      }}
    >
      {children}
    </div>
  );
}
