import type { Practice } from "../types.ts";
import { PHASES, TIER_CONFIG } from "../constants.ts";

interface SDLCViewProps {
  practices: Practice[];
  completed: Set<string>;
  selected: string | null;
  setSelected: (id: string | null) => void;
  hoveredPhase: string | null;
  setHoveredPhase: (id: string | null) => void;
}

export function SDLCView({
  practices,
  completed,
  selected,
  setSelected,
  hoveredPhase,
  setHoveredPhase,
}: SDLCViewProps) {
  return (
    <div>
      <div className="mb-7">
        <h2 className="text-2xl font-bold font-mono tracking-tight mb-1.5">SDLC Mapping</h2>
        <p className="text-[13px] text-zinc-500 max-w-[560px] leading-relaxed">
          See where each practice fits. Hover a phase to highlight.
        </p>
      </div>

      {/* Phase header row */}
      <div className="flex gap-0 mb-8 relative">
        {PHASES.map((phase, i) => {
          const inPhase = practices.filter((p) => p.phases.includes(phase.id));
          const doneCount = inPhase.filter((p) => completed.has(p.id)).length;
          const isHov = hoveredPhase === phase.id;
          return (
            <div key={phase.id} className="flex-1 relative">
              <div
                onMouseEnter={() => setHoveredPhase(phase.id)}
                onMouseLeave={() => setHoveredPhase(null)}
                className="text-center px-2.5 py-4.5 cursor-pointer transition-all rounded-[10px] mx-0.5"
                style={{
                  background: isHov ? "rgba(96,165,250,0.08)" : "rgba(255,255,255,0.018)",
                  border: isHov
                    ? "1px solid rgba(96,165,250,0.2)"
                    : "1px solid rgba(255,255,255,0.04)",
                }}
              >
                <div className="text-2xl mb-1">{phase.icon}</div>
                <div
                  className="text-[13px] font-semibold font-mono mb-0.5 transition-colors"
                  style={{ color: isHov ? "#60a5fa" : "#e4e4e7" }}
                >
                  {phase.label}
                </div>
                <div className="text-[10px] text-zinc-600 font-mono">
                  {doneCount}/{inPhase.length}
                </div>
              </div>
              {i < PHASES.length - 1 && (
                <div className="absolute -right-1.5 top-1/2 -translate-y-1/2 text-zinc-700 text-sm z-[2]">
                  {"\u2192"}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Phase columns with practice cards */}
      <div
        className="grid gap-1.5 items-start"
        style={{ gridTemplateColumns: `repeat(${PHASES.length}, 1fr)` }}
      >
        {PHASES.map((phase) => {
          const inPhase = practices.filter((p) => p.phases.includes(phase.id));
          const dimmed = hoveredPhase !== null && hoveredPhase !== phase.id;
          return (
            <div key={phase.id} className="flex flex-col gap-1.5">
              {inPhase.map((p) => {
                const cfg = TIER_CONFIG[p.tier] || TIER_CONFIG.low;
                const done = completed.has(p.id);
                const isSel = selected === p.id;
                return (
                  <div
                    key={p.id}
                    onClick={() => setSelected(isSel ? null : p.id)}
                    className="px-3 py-2.5 rounded-lg cursor-pointer transition-all"
                    style={{
                      border: isSel
                        ? `1.5px solid ${cfg.border}`
                        : "1.5px solid rgba(255,255,255,0.06)",
                      background: isSel ? cfg.glow : "rgba(255,255,255,0.018)",
                      opacity: dimmed ? 0.2 : 1,
                    }}
                  >
                    <div className="flex items-center gap-1.5 mb-1">
                      <div
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{
                          background: done ? cfg.color : "transparent",
                          border: `2px solid ${cfg.color}`,
                        }}
                      />
                      <span
                        className="text-[11.5px] font-semibold leading-snug"
                        style={{ color: done ? cfg.color : "#e4e4e7" }}
                      >
                        {p.title}
                      </span>
                    </div>
                    <span
                      className="text-[9px] px-1.5 py-px rounded-sm inline-block font-mono font-semibold"
                      style={{
                        background: cfg.bg + "33",
                        color: cfg.color,
                      }}
                    >
                      {cfg.label}
                    </span>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}
