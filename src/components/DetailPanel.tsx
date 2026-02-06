import type { Practice } from "../types.ts";
import { PHASES, TIER_CONFIG } from "../constants.ts";
import { Label } from "./Label.tsx";

interface DetailPanelProps {
  practice: Practice;
  completed: Set<string>;
  toggleComplete: (id: string) => void;
  isUnlocked: boolean;
  onClose: () => void;
  allPractices: Practice[];
}

export function DetailPanel({
  practice,
  completed,
  toggleComplete,
  isUnlocked,
  onClose,
  allPractices,
}: DetailPanelProps) {
  const cfg = TIER_CONFIG[practice.tier] || TIER_CONFIG.low;
  const done = completed.has(practice.id);
  const prereqPractices = practice.prereqs
    .map((id) => allPractices.find((p) => p.id === id))
    .filter((p): p is Practice => p !== undefined);
  const dependents = allPractices.filter((p) => p.prereqs.includes(practice.id));

  return (
    <div className="p-5 w-[344px]">
      <div className="flex justify-end mb-2.5">
        <button
          onClick={onClose}
          className="bg-white/6 border-none text-zinc-500 cursor-pointer px-2 py-0.5 rounded text-[13px] hover:bg-white/10 transition-colors"
        >
          {"\u2715"}
        </button>
      </div>

      <div
        className="inline-block px-2 py-0.5 text-[10px] font-bold font-mono uppercase tracking-wider rounded mb-2.5"
        style={{
          color: cfg.color,
          background: cfg.bg + "33",
          border: `1px solid ${cfg.border}44`,
        }}
      >
        {cfg.label} &middot; {practice.effort} Effort
      </div>

      <h3 className="text-xl font-bold font-mono tracking-tight mb-2.5 text-zinc-100">
        {practice.title}
      </h3>
      <p className="text-[13px] text-zinc-400 leading-relaxed mb-4.5">
        {practice.description}
      </p>

      <Label>SDLC Phases</Label>
      <div className="flex gap-1.5 flex-wrap mb-4.5">
        {PHASES.map((ph) => {
          const active = practice.phases.includes(ph.id);
          return (
            <span
              key={ph.id}
              className="text-[11px] px-2 py-0.5 rounded-[5px] font-mono"
              style={{
                background: active ? "rgba(96,165,250,0.1)" : "rgba(255,255,255,0.03)",
                color: active ? "#60a5fa" : "#3f3f46",
                border: active ? "1px solid rgba(96,165,250,0.2)" : "1px solid transparent",
              }}
            >
              {ph.icon} {ph.label}
            </span>
          );
        })}
      </div>

      {practice.actions.length > 0 && (
        <>
          <Label>Key Actions</Label>
          <div className="flex flex-col gap-1.5 mb-4.5">
            {practice.actions.map((a, i) => (
              <div
                key={i}
                className="text-[12.5px] text-zinc-400 px-2 py-1 bg-white/[0.025] rounded-[5px]"
                style={{ borderLeft: `2px solid ${cfg.color}44` }}
              >
                {a}
              </div>
            ))}
          </div>
        </>
      )}

      {prereqPractices.length > 0 && (
        <>
          <Label>Prerequisites</Label>
          <div className="mb-4.5">
            {prereqPractices.map((p) => {
              const pCfg = TIER_CONFIG[p.tier] || TIER_CONFIG.low;
              return (
                <div
                  key={p.id}
                  className="flex items-center gap-2 text-[12.5px] py-0.5"
                  style={{ color: completed.has(p.id) ? pCfg.color : "#71717a" }}
                >
                  <span className="text-[11px]">{completed.has(p.id) ? "\u2705" : "\u2B1C"}</span>
                  {p.title}
                </div>
              );
            })}
          </div>
        </>
      )}

      {dependents.length > 0 && (
        <>
          <Label>Unlocks</Label>
          <div className="mb-5">
            {dependents.map((p) => (
              <div key={p.id} className="text-[12.5px] text-zinc-500 py-0.5">
                {"\u2192"} {p.title}
              </div>
            ))}
          </div>
        </>
      )}

      <button
        onClick={() => toggleComplete(practice.id)}
        disabled={!isUnlocked && !done}
        className="w-full py-2.5 rounded-lg text-[13px] font-semibold font-sans border-none transition-all"
        style={{
          cursor: isUnlocked || done ? "pointer" : "not-allowed",
          background: done
            ? "rgba(255,255,255,0.06)"
            : isUnlocked
              ? `linear-gradient(135deg, ${cfg.color}, ${cfg.border})`
              : "rgba(255,255,255,0.04)",
          color: done ? "#a1a1aa" : isUnlocked ? "#fff" : "#3f3f46",
        }}
      >
        {done
          ? "\u21A9 Mark Incomplete"
          : isUnlocked
            ? "\u2713 Mark Complete"
            : "\uD83D\uDD12 Complete Prerequisites First"}
      </button>
    </div>
  );
}
