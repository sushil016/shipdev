const routes = [
  "M109 88H87a14 14 0 0 1-14-14V57H66",
  "M151 88h22a14 14 0 0 0 14-14V57h7",
  "M109 102H87a14 14 0 0 0-14 14v17h-7",
  "M151 102h22a14 14 0 0 1 14 14v17h7",
];

export function ServiceDiagram() {
  return (
    <div className="service-diagram" aria-hidden="true">
      <svg viewBox="0 0 260 190" fill="none" focusable="false">
        <g className="service-diagram-rings">
          <circle cx="130" cy="95" r="45" />
          <circle cx="130" cy="95" r="63" />
          <circle cx="130" cy="95" r="80" />
        </g>
        {routes.map(route => <path key={route} className="service-diagram-route" d={route} pathLength="1" />)}
        {routes.map(route => <path key={route} className="service-diagram-signal" d={route} pathLength="1" />)}

        <g className="service-diagram-node" transform="translate(46 57)">
          <rect x="-20" y="-18" width="40" height="36" rx="9" />
          <path d="M-9-6H9V7H-9zM-9-2H9m-11-2h.1m-4 0h.1" />
        </g>
        <g className="service-diagram-node" transform="translate(214 57)">
          <rect x="-20" y="-18" width="40" height="36" rx="9" />
          <path d="m-7-5 5 5-5 5m9 0h6" />
        </g>
        <g className="service-diagram-node" transform="translate(46 133)">
          <rect x="-20" y="-18" width="40" height="36" rx="9" />
          <path d="M0-9 8 0 0 9-8 0Zm-8 9H8" />
        </g>
        <g className="service-diagram-node" transform="translate(214 133)">
          <rect x="-20" y="-18" width="40" height="36" rx="9" />
          <path d="M-9 7V-7m0 14H9M-6 3l5-4 4 1 5-6m-4 0h4v4" />
        </g>

        <g className="service-diagram-core">
          <rect x="107" y="72" width="46" height="46" rx="13" />
          <path d="M114 102h12l12-13h8m-14 13h7l7-7m-30 1 7-7h6" />
        </g>
      </svg>
    </div>
  );
}
