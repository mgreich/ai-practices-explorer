import type { Practice, Phase, TierConfig } from "./types.ts";

export const PHASES: Phase[] = [
  { id: "plan", label: "Plan", icon: "\u{1F4CB}" },
  { id: "design", label: "Design", icon: "\u{1F3A8}" },
  { id: "develop", label: "Develop", icon: "\u{2699}\u{FE0F}" },
  { id: "test", label: "Test", icon: "\u{1F9EA}" },
  { id: "deploy", label: "Deploy", icon: "\u{1F680}" },
];

export const TIER_CONFIG: Record<string, TierConfig> = {
  low: { label: "Low Risk", color: "#16a34a", bg: "#dcfce7", border: "#86efac", glow: "rgba(22,163,74,0.12)" },
  medium: { label: "Medium Risk", color: "#d97706", bg: "#fef3c7", border: "#fcd34d", glow: "rgba(217,119,6,0.12)" },
  high: { label: "High Risk", color: "#dc2626", bg: "#fee2e2", border: "#fca5a5", glow: "rgba(220,38,38,0.12)" },
};

export const EFFORT_DOTS: Record<string, number> = { Low: 1, Medium: 2, High: 3 };

export const FALLBACK_DATA: Practice[] = [
  { id: "agreement", title: "Team AI Agreement", tier: "low", effort: "Medium", phases: ["plan"], description: "Align on how your team uses AI \u2014 tool access, review standards, pitfall awareness.", actions: ["Define approved tools", "Set code review expectations for AI output", "Discuss team depth of adoption"], prereqs: [] },
  { id: "training", title: "AI Training & Skill Building", tier: "low", effort: "Medium", phases: ["plan"], description: "Structured learning on AI tool strengths, limitations, and prompting patterns.", actions: ["Complete Coursera Claude Code courses", "Run internal brown bags", "Pair with experienced AI users"], prereqs: [] },
  { id: "understand", title: "Understanding Code with AI", tier: "low", effort: "Low", phases: ["plan", "develop"], description: "Use AI to explain, summarize, and trace unfamiliar or legacy code.", actions: ["Explain complex functions", "Generate onboarding docs", "Trace data flows", "Identify code smells"], prereqs: ["training"] },
  { id: "artifacts", title: "Generating Artifacts & Diagrams", tier: "low", effort: "Low", phases: ["plan", "design"], description: "Generate architecture diagrams, ADRs, and visual aids for communication.", actions: ["UML / C4 diagrams", "Sequence diagrams", "API documentation", "Client presentation aids"], prereqs: ["training"] },
  { id: "estimation", title: "Epic Research & Estimation", tier: "medium", effort: "Medium", phases: ["plan"], description: "Accelerate research, POCs, and story generation during planning.", actions: ["Research tech options", "Build quick POCs", "Generate story breakdowns", "Vet estimates with team"], prereqs: ["understand", "artifacts"] },
  { id: "small-tasks", title: "Small Engineering Tasks", tier: "medium", effort: "Low", phases: ["develop"], description: "Scoped changes touching 1\u20132 files. This is where you build real intuition.", actions: ["Write unit tests", "Add utility functions", "Small bug fixes", "Update config / docs"], prereqs: ["understand"] },
  { id: "configure", title: "Configuring Your AI Assistant", tier: "medium", effort: "Medium", phases: ["develop"], description: "Tune AI tools to your project with AGENTS.md, skills, hooks, and rules.", actions: ["Write AGENTS.md", "Create task-specific skills", "Set up linter/type-check hooks", "Team vs personal tuning"], prereqs: ["small-tasks"] },
  { id: "debugging", title: "AI-Assisted Debugging", tier: "medium", effort: "Medium", phases: ["develop", "test", "deploy"], description: "Feed errors, logs, and stack traces to AI for faster diagnosis.", actions: ["Interactive debug modes", "Log pattern analysis", "Observability tool integration"], prereqs: ["small-tasks", "configure"] },
  { id: "refactoring", title: "Refactoring & Migrations", tier: "high", effort: "High", phases: ["develop"], description: "Large-scale code changes \u2014 framework upgrades, pattern migrations, tech debt.", actions: ["Framework upgrades", "Library migrations", "Pattern refactoring", "Incremental module-by-module approach"], prereqs: ["configure", "debugging"] },
  { id: "feature-dev", title: "Feature Development", tier: "high", effort: "High", phases: ["design", "develop", "test"], description: "Full AI-assisted feature development with plan mode, guardrails, and sub-agents.", actions: ["Plan mode + spec docs", "TDD guardrails", "Sub-agent verification", "Human learning reviews"], prereqs: ["configure", "debugging"] },
  { id: "team-integration", title: "Deep Team Integrations", tier: "high", effort: "High", phases: ["plan", "design", "develop", "test", "deploy"], description: "Embed AI into team-wide workflows, onboarding, and quality processes.", actions: ["Code quality ownership model", "Design system alignment", "Context-switch management", "AI onboarding program"], prereqs: ["feature-dev", "refactoring"] },
];
