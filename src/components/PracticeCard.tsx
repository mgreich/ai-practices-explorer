import type { Practice, TierConfig } from "../types.ts";
import { PHASES, EFFORT_DOTS } from "../constants.ts";

interface PracticeCardProps {
  practice: Practice;
  cfg: TierConfig;
  selected: string | null;
  setSelected: (id: string | null) => void;
  isUnlocked: (p: Practice) => boolean;
  completed: Set<string>;
  hoveredNode: string | null;
  setHoveredNode: (id: string | null) => void;
}

export function PracticeCard({
  practice: p,
  cfg,
  selected,
  setSelected,
  isUnlocked,
  completed,
  hoveredNode,
  setHoveredNode,
}: PracticeCardProps) {
  const unlocked = isUnlocked(p);
  const done = completed.has(p.id);
  const isSel = selected === p.id;
  const isHov = hoveredNode === p.id;

  return (
    <div
      onClick={() => setSelected(isSel ? null : p.id)}
      onMouseEnter={() => setHoveredNode(p.id)}
      onMouseLeave={() => setHoveredNode(null)}
      className="relative px-4.5 py-4 rounded-[10px] cursor-pointer transition-all"
      style={{
        border: isSel ? `1.5px solid ${cfg.border}` : "1.5px solid rgba(255,255,255,0.06)",
        background: isSel ? cfg.glow : isHov ? "rgba(255,255,255,0.035)" : "rgba(255,255,255,0.018)",
        opacity: unlocked ? 1 : 0.4,
        transform: isHov && unlocked ? "translateY(-1px)" : "none",
      }}
    >
      <div className="absolute top-2.5 right-2.5 flex gap-1.5">
        {!unlocked && <span className="text-[13px] opacity-60">{"\uD83D\uDD12"}</span>}
        {done && (
          <span
            className="w-4.5 h-4.5 rounded-full flex items-center justify-center text-[10px] text-white"
            style={{ background: cfg.color }}
          >
            {"\u2713"}
          </span>
        )}
      </div>

      <div
        className="text-sm font-semibold mb-1 pr-8"
        style={{ color: done ? cfg.color : "#e4e4e7" }}
      >
        {p.title}
      </div>
      <div className="text-xs text-zinc-500 leading-relaxed mb-2">{p.description}</div>

      <div className="flex items-center gap-2.5 flex-wrap">
        <div className="flex items-center gap-1">
          <span className="text-[9px] text-zinc-600 font-mono">Effort</span>
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="w-1.5 h-1.5 rounded-full"
              style={{
                background: i <= (EFFORT_DOTS[p.effort] || 2) ? cfg.color : "rgba(255,255,255,0.1)",
              }}
            />
          ))}
        </div>
        <div className="flex gap-1 flex-wrap">
          {p.phases.map((ph) => (
            <span
              key={ph}
              className="text-[9px] px-1.5 py-px rounded-sm bg-white/5 text-zinc-400 font-mono"
            >
              {PHASES.find((x) => x.id === ph)?.icon} {ph}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
