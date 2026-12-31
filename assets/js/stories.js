const controlData = {
  "ownership": [
    "Ownership"
  ],
  "risk": [
    "Risk"
  ],
  "validation": [
    "Validation"
  ],
  "escalation": [
    "Escalation"
  ],
  "dependencies": [
    "Dependencies"
  ]
};

const proof = [
  ["Release readiness", "What would make us roll back?",
   "I’ve led TeamConnect 7.x and 8.0 releases across insurance, finance and manufacturing. Before sign-off, I ask the client which workflows they can’t afford to lose and what would trigger a rollback.",
   "See a release review", 1],
  ["Concurrent delivery", "Who owns the next decision?",
   "Across nine upgrades, I tracked the next decision for each client. For a separate handover covering seven engagements, I wrote down each open question and who would pick it up.",
   "Explore my career route", "experience"],
  ["Workflow adoption", "Which call needs me first?",
   "I built a brief that brings requests, blockers and meeting changes into one place. Two delivery teams adopted it. Each person checks the draft against the original messages before acting.",
   "Try the daily brief", "innovation"]
];

const leads = [
  ["One issue across", "several environments",
   "I matched migration errors across environments. Product Engineering accepted the issue for formal tracking."],
  ["One failed test,", "two blocked checks",
   "Of 17 checks on day one, three depended on saving an invoice. I recorded one failure and kept the other two open for retesting."],
  ["A daily brief", "for two teams",
   "I built a workflow that gathers decisions, blockers and meeting changes from three apps. Two delivery teams adopted it."]
];

const cases = [
  {
    "id": "pattern",
    "title": "The recurring defect",
    "sector": "Product Engineering · Escalation",
    "challenge": "At first, each migration failure looked like a separate client problem. I needed to find out what the reports had in common.",
    "responsibility": "I lined up the symptoms, the steps that led to them and the conditions in each environment. I shared the matching evidence with Support and Product Engineering.",
    "outcome": "Product Engineering accepted the issue for formal tracking. We could now point to a single record when the same symptom appeared.",
    "lesson": "I can show a pattern before I know the root cause. It helps to tell the next team exactly what I know and what still needs testing."
  },
  {
    "id": "golives",
    "title": "The release review",
    "sector": "TeamConnect · Day one of testing",
    "challenge": "An invoice wouldn’t save. If the client saw three failed tests, they could reasonably expect three separate fixes.",
    "responsibility": "In my record of 17 checks, I marked creation as failed and routing and approval as blocked. I also flagged search for a retest once indexing finished.",
    "outcome": "The team had one invoice error to investigate and a clear order for retesting. The separate search check could proceed as soon as the index was ready.",
    "lesson": "A check that hasn’t run still needs an owner and a place in the plan."
  },
  {
    "id": "brief",
    "title": "AI Upgrade Daily Brief",
    "sector": "Professional Services · Daily planning",
    "challenge": "Across concurrent upgrades, a meeting could move in my calendar while the blocker I needed to discuss sat in a Teams conversation.",
    "responsibility": "I built an AI-assisted brief around four questions. What changed? What’s blocked? Who needs an answer? What do I need for my next call? I refined it with feedback from my manager.",
    "outcome": "Two delivery teams adopted the workflow. A person checks the draft against the original messages before acting on it.",
    "lesson": "A shorter summary helps. The useful part is knowing which conversation to have first."
  }
];

// Show the release review first to follow the invoice question.
const order = [
  1,
  0,
  2
];
