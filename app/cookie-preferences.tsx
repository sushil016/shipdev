"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const storageKey = "shipdev-cookie-preference";
type Preference = "essential" | "optional";
let sessionPreference: Preference | null = null;

function subscribe(refresh: () => void) {
  window.addEventListener("storage", refresh);
  return () => window.removeEventListener("storage", refresh);
}

function readPreference() {
  try {
    const value = localStorage.getItem(storageKey);
    return value === "essential" || value === "optional" ? value : sessionPreference;
  } catch {
    return sessionPreference;
  }
}

export function CookiePreferences() {
  const stored = useSyncExternalStore(subscribe, readPreference, () => undefined);
  const [reopened, setReopened] = useState(false);
  const [saved, setSaved] = useState<Preference | null>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const primaryChoice = useRef<HTMLButtonElement>(null);
  const visible = reopened || (stored === null && saved === null);

  useEffect(() => {
    if (reopened) primaryChoice.current?.focus();
  }, [reopened]);

  function closePreferences() {
    setReopened(false);
    if (reopened) trigger.current?.focus();
  }

  function save(choice: Preference) {
    sessionPreference = choice;
    try {
      localStorage.setItem(storageKey, choice);
    } catch {
      // Keep the choice for this visit if storage is unavailable.
    }
    setSaved(choice);
    closePreferences();
  }

  return <>
    <button ref={trigger} className="cookie-settings" type="button" onClick={() => setReopened(true)}>
      Cookie settings
    </button>
    {visible && (
      <section
        className="cookie-banner"
        aria-labelledby="cookie-heading"
        onKeyDown={(event) => {
          if (event.key === "Escape" && reopened) closePreferences();
        }}
      >
        <h2 id="cookie-heading">Cookie preferences</h2>
        <p>We save your cookie choice on this device. ShipDev Studio currently uses no optional analytics or advertising cookies. <a href="/trust/cookies"><u>Storage details</u></a></p>
        <div className="cookie-actions">
          <button ref={primaryChoice} type="button" onClick={() => save("essential")}>Essential only</button>
          <button type="button" className="cookie-allow" onClick={() => save("optional")}>Allow optional cookies</button>
        </div>
      </section>
    )}
  </>;
}
