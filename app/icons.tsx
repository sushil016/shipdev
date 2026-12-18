type ArrowDirection = "up-right" | "right" | "down" | "up";

const paths: Record<ArrowDirection, string> = {
  "up-right": "M5 15 15 5M5 5h10v10",
  right: "M3.5 10h12.75M10.5 4.25 16.25 10l-5.75 5.75",
  down: "M10 3.75v12.5m-5.75-5.75L10 16.25l5.75-5.75",
  up: "M10 16.25V3.75M4.25 9.5 10 3.75l5.75 5.75",
};

export function Arrow({ direction = "up-right" }: { direction?: ArrowDirection }) {
  return (
    <svg className="arrow" width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d={paths[direction]} stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Brand({ home = "" }: { home?: string }) {
  return (
    <a className="brand" href={home || "#top"} translate="no" aria-label="ShipDev Studio home">
      {/* Official lockups: light lettering for the dark theme and dark lettering for light. */}
      {/* eslint-disable-next-line @next/next/no-img-element -- Brand lockups are supplied SVG artwork with theme variants. */}
      <img className="brand-lockup brand-lockup-dark" src="/Ship-dev-asset/Final%20Logo/Cropped%20logo/Cropped%20v1-1.svg" alt="" width="343" height="84" />
      {/* eslint-disable-next-line @next/next/no-img-element -- Brand lockups are supplied SVG artwork with theme variants. */}
      <img className="brand-lockup brand-lockup-light" src="/Ship-dev-asset/Final%20Logo/Cropped%20logo/Cropped%20v1-2.svg" alt="" width="343" height="84" />
      <span className="brand-studio">Studio</span>
    </a>
  );
}
