export type DisclosureItem = {
  id: string;
  title: string;
  summary?: string;
  detail: string;
};

export const industries = [
  { title: "Startups & founders", description: "Prototype a new idea, test the core journey, and put a first release in front of customers." },
  { title: "SaaS companies", description: "Build customer onboarding, workspace controls, reporting, and billing that can grow with the product." },
  { title: "Fintech", description: "Design clear workflows for account onboarding, approvals, reporting, and financial operations." },
  { title: "Healthtech", description: "Build scheduling, intake, and coordination tools around the needs of care teams and patients." },
  { title: "Ecommerce & retail", description: "Connect storefronts, inventory, orders, and post-purchase experiences." },
  { title: "Marketplaces", description: "Give buyers and sellers clear paths through discovery, listings, bookings, and payments." },
  { title: "Logistics & supply chain", description: "Build tools for managing orders, tracking shipments, and handling exceptions as they happen." },
  { title: "Real estate & proptech", description: "Build property search, listing management, inquiry flows, and tools for the teams behind them." },
  { title: "Edtech", description: "Create course platforms, learner dashboards, and tools for educators to publish and manage content." },
  { title: "Legal tech", description: "Organize intake, documents, and review workflows so teams can see what needs action." },
  { title: "Agencies", description: "Bring in a delivery team for a client project." },
  { title: "Enterprise & SMB", description: "Improve the systems that serve teams across your organisation." },
  { title: "Robotics & automation", description: "Make machine data usable through operator dashboards, alerts, and workflow integrations." },
];

export const solutions: DisclosureItem[] = [
  {
    id: "mvp",
    title: "MVP development",
    detail: "Identify the smallest release that tests the idea, then build and instrument the core journey so you can learn from real use.",
  },
  {
    id: "dedicated-team",
    title: "Dedicated development team",
    detail: "Add design and engineering capacity around your existing roadmap, tools, and release schedule.",
  },
  {
    id: "codebase-takeover",
    title: "Codebase rescue & takeover",
    detail: "Review the repository, environments, and release process. Prioritize the repairs that help a new team take over safely.",
  },
  {
    id: "prototype-rescue",
    title: "Vibe-coded app rescue",
    detail: "Turn a generated prototype into a maintainable product by reviewing its architecture, permissions, data handling, and critical user flows.",
  },
  {
    id: "legacy",
    title: "Legacy modernisation",
    detail: "Plan your migration in stages, preserve essential workflows, and replace the parts of the system that make changes difficult.",
  },
  {
    id: "rag",
    title: "LLM integration & RAG",
    detail: "Connect language models to approved company data so assistants can answer with relevant context and provide references where available.",
  },
  {
    id: "ai-agents",
    title: "AI agents & workflow automation",
    detail: "Automate repeatable work with defined tools, permissions, escalation paths, and human approval for sensitive actions.",
  },
  {
    id: "cto",
    title: "Fractional CTO & consulting",
    detail: "Get technical input on architecture, hiring, vendor choices, and which decisions need to happen before the next release.",
  },
  {
    id: "cloud",
    title: "Cloud, DevOps & cost",
    detail: "Improve deployment, monitoring, and hosting. Review where infrastructure spend goes and what can be simplified.",
  },
  {
    id: "integrations",
    title: "API & third-party integrations",
    detail: "Connect tools for payments, CRM, communications, or operations with clear ownership, error handling, and retry behavior.",
  },
  {
    id: "performance",
    title: "Performance & scalability",
    detail: "Find where the product slows down, use measurements to prioritize fixes, and test the flows customers rely on under load.",
  },
];

export const questions: DisclosureItem[] = [
  {
    id: "budget",
    title: "How much does custom software development cost with ShipDev Studio?",
    detail: "We quote each project individually. The number of roles and workflows, integrations, web and mobile platforms, AI features, compliance requirements and timing all affect the estimate. Send a project brief or arrange a discovery call for a quote.",
  },
  {
    id: "timing",
    title: "How long does it take to build an MVP?",
    detail: "The timeline depends on the first release and its dependencies. We define the core journey, call out any long-lead work, and agree on review and release milestones.",
  },
  {
    id: "ownership",
    title: "Who owns the source code and intellectual property?",
    detail: "We confirm ownership, third-party licenses, and handover requirements in the project scope so you know what you will receive at launch.",
  },
  {
    id: "existing-product",
    title: "Can ShipDev Studio take over an existing codebase?",
    detail: "Yes. We start by reviewing the codebase, how it is deployed, and the issues your team sees. From there we propose a takeover or a targeted repair plan.",
  },
  {
    id: "remote",
    title: "How do you work across time zones?",
    detail: "Yes. Tell us your time zone and availability so we can agree on meeting overlap, written updates, and a review schedule that works for everyone.",
  },
  {
    id: "stack",
    title: "Which technology stack do you use?",
    detail: "We choose the stack based on the product, existing systems, and who will maintain it. If you already have a working stack, we assess what is worth keeping.",
  },
  {
    id: "ai",
    title: "Does ShipDev Studio build AI and LLM features?",
    detail: "Yes. We start with one workflow and compare options for access, quality, cost, and speed before integrating a model or rolling it out to users.",
  },
  {
    id: "start",
    title: "How do we start a project?",
    detail: "Email us with the problem you want to solve, what you already have, and your target timing. A brief, sketches, or a link to the current product can help.",
  },
];
