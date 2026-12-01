import { Arrow } from "./icons";

const paths = {
  cloud: "M6.5 18a5 5 0 1 1 1-9.9A6 6 0 0 1 19 10a4 4 0 1 1 0 8Z",
  terminal: "m4 6 6 6-6 6m8 0h7",
  rocket: "M9 14c0-5 4-9 11-10 0 7-4 11-9 12l-2-2Zm0-4-4 1-2 4 5-1m6 2-1 5 4-2 1-5M7 17c-3 0-4 3-4 4 2 0 4-1 4-4Zm7-8h.01",
  ai: "M12 5c-2-4-6-2-6 1-3 0-4 4-2 6-2 3 0 6 3 6 0 4 5 4 5 1V5Zm0 0c2-4 6-2 6 1 3 0 4 4 2 6 2 3 0 6-3 6 0 4-5 4-5 1M6 6l2 2m10-2-2 2m-9 5 2 2m8-2-2 2",
  mail: "M3 5h18v14H3z m0 1 9 7 9-7",
  card: "M3 5h18v14H3z M3 9h18",
  data: "M4 6c0-4 16-4 16 0s-16 4-16 0Zm0 0v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0",
  grid: "M3 4h18v16H3z M3 10h18M9 10v10m6-10v10",
  chat: "M4 4h16v13H9l-5 4V4Z",
  code: "m7 6-5 6 5 6m10-12 5 6-5 6m-4-15-2 18",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6",
  cursor: "m6 4 13 9-6 1-3 6-4-16Zm-2-2L3 1m7 2 1-2M2 7H0",
  people: "M15 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM5 20v-2a7 7 0 0 1 14 0v2M18 4c4 1 4 6 1 7m1 3c2 1 3 3 3 5",
};
type SymbolName = keyof typeof paths;
export function LineIcon({ name }: { name: SymbolName }) {
  return <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>;
}
function StudioMark() {
  return <svg viewBox="0 0 36 32" width="38" height="34" aria-hidden="true"><path d="M1 22h11l12-13h10M20 22h5l8-8M2 16l7-7h6" fill="none" stroke="currentColor" strokeWidth="3.7" /></svg>;
}
const services: [SymbolName, string, string, string][] = [
  ["cloud","Scalable SaaS","Multi-tenant platforms that grow with you.","service-saas"],
  ["terminal","Custom software","Built around how your business works.","service-custom-software"],
  ["rocket","MVP in 3–4 weeks","A production-grade first release.","solutions"],
  ["ai","AI-powered solutions","LLMs, RAG and automation in production.","service-applied-ai"],
];
const nodes: SymbolName[] = ["card","code","data","grid","mail","chat"];

function Waves() {
  return <svg className="project-waves" viewBox="0 0 260 220" preserveAspectRatio="none" aria-hidden="true">
    {Array.from({length:12}, (_,i) => <path key={i} d={`M-12 ${140+i*6} C52 ${52+i*5}, 98 ${-37+i*6}, 158 ${44+i*4} S242 ${174-i*5}, 279 ${64+i*8}`} fill="none" stroke={i===4?"#58af51":"#dedfdd"} strokeWidth={i===4?2:1.15} />)}
  </svg>;
}

function Integrations() {
  return <div className="orbit-art" aria-hidden="true"><div className="orbit-track">
    <div className="orbit-inner" /><div className="orbit-mark"><StudioMark /></div>
    {nodes.map(name => <span key={name} className={`orbit-node node-${name}`}><LineIcon name={name}/></span>)}
  </div></div>;
}

function Chart() {
  return <div className="analytics-art" aria-hidden="true">
    <span className="chart-tag search-tag"><LineIcon name="search" />Search</span>
    <span className="chart-tag event-tag"><LineIcon name="cursor" />Events</span>
    <svg viewBox="0 0 260 210" preserveAspectRatio="none" className="chart-lines">
      <defs><linearGradient id="area-fill" x2="0" y2="1"><stop stopColor="#86d780" stopOpacity=".36"/><stop offset="1" stopColor="#86d780" stopOpacity=".04"/></linearGradient></defs>
      <path d="M0 44h260M0 104h260M0 164h260M0 202h260" stroke="#e8eae7" fill="none"/>
      <path d="M65 10v192m65-192v192m65-192v192" stroke="#e6e8e6" strokeDasharray="2 4"/>
      <path d="M8 188C45 181 64 153 95 148S145 139 161 115S193 88 239 39V202H8Z" fill="url(#area-fill)"/>
      <path d="M8 188C45 181 64 153 95 148S145 139 161 115S193 88 239 39" fill="none" stroke="#a1cfa0" strokeWidth="1.7"/>
      <path d="M8 196C70 189 82 174 123 171S188 133 239 119" fill="none" stroke="#b9c5b8" strokeDasharray="3 4"/>
      <circle cx="239" cy="39" r="4.4" fill="#60ba54" stroke="#fff" strokeWidth="2"/>
    </svg>
    <span className="chart-tag cohort-tag"><LineIcon name="people"/>Cohorts</span>
  </div>;
}

export function ProjectOverview() {
  return <section className="overview-field" aria-label="Project overview"><div className="overview-board">
    <a className="board-card process-preview" href="#process"><div className="board-title"><h2>How a<br/>project runs</h2><StudioMark /></div>
      <Waves/><div className="phase-link"><span className="phase-arrow"><Arrow direction="down"/></span><div><strong>See the four phases</strong><p>Scope · design · build · run</p></div></div>
    </a>
    <div className="service-stack">{services.map(([icon,title,body,id]) => <a className="board-card mini-service" href={`#${id}`} key={id}>
      <span className="mini-icon"><LineIcon name={icon}/></span><div><h3>{title}</h3><p>{body}</p></div><Arrow/>
    </a>)}</div>
    <div className="connect-stack"><a href="#solutions" className="board-card api-preview"><Integrations/>
      <div><h3>If it has an API, we can connect it.</h3><p>Stripe, Slack, HubSpot, your ERP, OpenAI and Anthropic.</p></div>
    </a><a href="#services" className="board-card stack-link"><div><h3>Full stack</h3><p>Web, mobile, cloud and AI in one team.</p></div><span className="stack-indicator" aria-hidden="true"/></a></div>
    <a href="#service-search-growth" className="board-card analytics-preview"><div><h2>Analytics</h2><p>Instrumented from day one, so every decision is an informed one.</p></div>
      <Chart/><div><strong>Measured from the first release <Arrow/></strong><p>Product analytics and search tracking set up at launch.</p></div>
    </a>
  </div></section>;
}
