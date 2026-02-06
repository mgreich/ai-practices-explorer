import type { Practice } from "../types.ts";
import { TIER_CONFIG } from "../constants.ts";
import { PracticeCard } from "./PracticeCard.tsx";

interface JourneyViewProps {
  practices: Practice[];
  completed: Set<string>;
  selected: string | null;
  setSelected: (id: string | null) => void;
  isUnlocked: (p: Practice) => boolean;
  hoveredNode: string | null;
  setHoveredNode: (id: string | null) => void;
}

const TIERS = ["low", "medium", "high"] as const;

export function JourneyView({
  practices,
  completed,
  selected,
  setSelected,
  isUnlocked,
  hoveredNode,
  setHoveredNode,
}: JourneyViewProps) {
  return (
    <div>
      <div className="mb-7">
        <h2 className="text-2xl font-bold font-mono tracking-tight mb-1.5">Your Journey</h2>
        <p className="text-[13px] text-zinc-500 max-w-[560px] leading-relaxed">
          Progress from low to high risk. Complete prerequisites to unlock the next level.
        </p>
      </div>

      {TIERS.map((tier) => {
        const tp = practices.filter((p) => p.tier === tier);
        if (!tp.length) return null;
        const cfg = TIER_CONFIG[tier];
        return (
          <div key={tier} className="mb-9">
            <div className="flex items-center gap-3 mb-3.5">
              <span
                className="px-2.5 py-0.5 text-[10px] font-bold font-mono uppercase tracking-wider rounded"
                style={{
                  color: cfg.color,
                  background: cfg.bg + "33",
                  border: `1px solid ${cfg.border}44`,
                }}
              >
                {cfg.label}
              </span>
              <div
                className="flex-1 h-px"
                style={{ background: `linear-gradient(90deg, ${cfg.border}44, transparent)` }}
              />
            </div>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(270px,1fr))] gap-2.5">
              {tp.map((p) => (
                <PracticeCard
                  key={p.id}
                  practice={p}
                  cfg={cfg}
                  selected={selected}
                  setSelected={setSelected}
                  isUnlocked={isUnlocked}
                  completed={completed}
                  hoveredNode={hoveredNode}
                  setHoveredNode={setHoveredNode}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
