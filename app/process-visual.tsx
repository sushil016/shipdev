import type { ReactNode } from "react";

const visuals: ReactNode[] = [
  <>
    <g className="phase-element">
      <rect className="phase-surface-back" x="100" y="59" width="102" height="120" rx="11" transform="rotate(13 151 119)" />
      <rect className="phase-surface-back" x="66" y="68" width="102" height="116" rx="11" transform="rotate(-13 117 126)" />
    </g>
    <g className="phase-element">
      <rect className="phase-surface" x="90" y="48" width="100" height="138" rx="12" />
      <path className="phase-line" d="M107 70h37m-37 9h22" />
      <path className="phase-line" d="M128 104h41m-41 20h33m-33 20h39" />
      <path className="phase-accent phase-draw" pathLength="1" d="m107 104 4 4 7-8m-11 24 4 4 7-8m-11 24 4 4 7-8" />
    </g>
    <g className="phase-element">
      <rect className="phase-dark" x="170" y="155" width="44" height="33" rx="9" />
      <path className="phase-accent" d="M182 173h20m-10-6v12" />
    </g>
  </>,
  <>
    <g className="phase-element">
      <rect className="phase-surface" x="50" y="55" width="151" height="112" rx="12" />
      <path className="phase-line" d="M50 75h151m-131 0v92" />
      <path className="phase-accent" d="M61 65h1m5 0h1m5 0h1" />
      <rect className="phase-inset" x="83" y="89" width="104" height="47" rx="6" />
      <path className="phase-line" d="M84 145h53m-53 8h31" />
    </g>
    <g className="phase-element">
      <path className="phase-accent phase-draw" pathLength="1" d="M102 124l16-18 15 10 12-11 18 19" />
      <rect className="phase-surface" x="172" y="106" width="54" height="81" rx="9" />
      <path className="phase-line" d="M188 117h20m-22 45h26m-26 8h17" />
      <rect className="phase-inset" x="184" y="127" width="30" height="26" rx="4" />
    </g>
    <path className="phase-element phase-pointer" d="m162 139 4 26 6-9 10-4Z" />
  </>,
  <>
    <g className="phase-element">
      <rect className="phase-surface" x="53" y="65" width="151" height="109" rx="12" />
      <path className="phase-line" d="M53 85h151m-136-10h2m5 0h2m5 0h2" />
      <path className="phase-line" d="M76 128h29m-29 10h15m41-28h45m-42 12h32m-28 12h32m-39 13h28" />
      <path className="phase-accent phase-draw" pathLength="1" d="m75 101 7 6-7 6m15 0h16" />
    </g>
    <path className="phase-line phase-draw" pathLength="1" d="M176 134h33v-26m0 26v27" />
    <g className="phase-element">
      <circle className="phase-dark" cx="209" cy="106" r="13" />
      <circle className="phase-dark" cx="209" cy="161" r="13" />
      <path className="phase-accent" d="m204 106 3 3 6-6m-9 58 3 3 6-6" />
    </g>
  </>,
  <>
    <g className="phase-element">
      <path className="phase-line" d="M55 164h170m-155 10h140" />
      <path className="phase-line" d="M145 71c5-21 29-28 46-15 10-4 21 2 23 10 9 1 15 8 15 16 0 10-7 16-17 16h-58c-9 0-15-5-15-13 0-6 2-11 6-14Z" />
    </g>
    <path className="phase-accent phase-draw" pathLength="1" d="M66 153c35-12 71-37 101-68" />
    <g className="phase-element">
      <path className="phase-pointer" d="m167 75 30-6-15 27-4-13-11-8Z" />
      <rect className="phase-surface" x="122" y="128" width="85" height="56" rx="9" />
      <path className="phase-line" d="M136 170h58m-58-9h58m-58-9h58" />
      <path className="phase-accent phase-draw" pathLength="1" d="M136 163h12l7-13 8 10 8-7h21" />
    </g>
  </>,
];

export function ProcessVisual({ index }: { index: number }) {
  return (
    <div className="phase-media media-slot" data-process-visual aria-hidden="true">
      <span className="phase-number">0{index + 1}</span>
      <svg viewBox="0 0 280 224" fill="none" focusable="false">
        {visuals[index]}
      </svg>
    </div>
  );
}
