export interface Practice {
  id: string;
  title: string;
  tier: "low" | "medium" | "high";
  effort: "Low" | "Medium" | "High";
  phases: string[];
  description: string;
  actions: string[];
  prereqs: string[];
}

export interface Phase {
  id: string;
  label: string;
  icon: string;
}

export interface TierConfig {
  label: string;
  color: string;
  bg: string;
  border: string;
  glow: string;
}

export type ViewType = "journey" | "sdlc";

export type DataSource = "fallback" | "sheet";
