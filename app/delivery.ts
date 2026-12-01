export const stages = [
  ["Scope it", "Week 1 · Written scope", "Discovery calls, a look at anything that exists, and a written scope with an estimate before you commit."],
  ["Design it", "Weeks 1–2 · Clickable prototype", "Flows and screens tested with real users, with the engineers who will build them in every review."],
  ["Build it", "Every sprint · Working demo", "Two-week sprints in your GitHub, a preview link on every pull request and tests gating every merge."],
  ["Run it", "Launch · Your cloud, your code", "Release to your own cloud, with monitoring, runbooks and handover documents your team can use."],
];

export const standards = [
  {
    title: "Governance & security", intro: "Clear accountability and controls from the first conversation.",
    items: [
      ["Executive sponsor", "Agree on a named lead who stays accountable from discovery to production."],
      ["Scope and estimate up front", "Approve the scope in writing and track changes together during the build."],
      ["Secure by design", "Least-privilege access, managed secrets and encrypted data are the defaults."],
      ["NDAs and procurement", "Settle mutual NDAs, service agreements and vendor onboarding before work starts."],
    ],
  },
  {
    title: "Engineering & delivery", intro: "A predictable cadence you can see, test and measure.",
    items: [
      ["Two-week release cadence", "Review working software at the end of each sprint."],
      ["Preview environments", "Open a review deployment for every pull request."],
      ["Automated quality gates", "Tests and continuous integration checks gate each merge to main."],
      ["AI and robotics in-house", "Plan LLMs, retrieval, agents, ROS 2 and edge AI with the same engineering team."],
    ],
  },
  {
    title: "Ownership & continuity", intro: "Everything we build stays yours and stays operable.",
    items: [
      ["Your repositories, your cloud", "Keep the code and project IP in your own environment from the first commit."],
      ["Direct line to engineering", "Work with engineers directly in Slack or Teams."],
      ["Documentation and runbooks", "Give your team the material it needs to run and maintain the system."],
      ["One accountable team", "Design, engineering and growth work from one backlog and one delivery plan."],
    ],
  },
];
