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

export function Brand() {
  return (
    <a className="brand" href="#top" translate="no" aria-label="ShipDev Studio home">
      <svg className="brand-mark" width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="6" fill="currentColor" />
        <path d="M7.5 19.25h6.25l6.5-6.5H24.5M18.5 19.25h2.75l3.25-3.25M7.5 16l3.25-3.25h2.75" fill="none" stroke="#0e0f11" strokeWidth="1.75" strokeLinecap="square" />
      </svg>
      <span>ShipDev<span className="brand-studio"> Studio</span></span>
    </a>
  );
}
