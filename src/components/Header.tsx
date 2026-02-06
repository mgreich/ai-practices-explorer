import type { ViewType, DataSource } from "../types.ts";

interface HeaderProps {
  dataSource: DataSource;
  practiceCount: number;
  showSetup: boolean;
  setShowSetup: (fn: (prev: boolean) => boolean) => void;
  view: ViewType;
  setView: (v: ViewType) => void;
  setSelected: (id: string | null) => void;
  completedCount: number;
  progress: number;
  loading: boolean;
  refreshSheet: () => void;
}

export function Header({
  dataSource,
  practiceCount,
  showSetup,
  setShowSetup,
  view,
  setView,
  setSelected,
  completedCount,
  progress,
  loading,
  refreshSheet,
}: HeaderProps) {
  const isConnected = dataSource === "sheet";

  return (
    <header className="flex flex-wrap items-center justify-between gap-3 border-b border-white/6 px-7 py-4 backdrop-blur-md bg-[rgba(10,10,15,0.85)]">
      <div className="flex items-center gap-4">
        <div>
          <h1 className="text-lg font-mono font-bold tracking-tight m-0 bg-gradient-to-br from-blue-400 to-purple-400 bg-clip-text text-transparent">
            AI Engineering Practices
          </h1>
          <p className="text-[11px] text-zinc-500 mt-0.5 font-mono">TXI Digital</p>
        </div>
        <button
          onClick={() => setShowSetup((s) => !s)}
          className="flex items-center gap-1.5 px-3 py-1 rounded-md text-[11px] font-mono cursor-pointer transition-colors"
          style={{
            background: isConnected ? "rgba(22,163,74,0.12)" : "rgba(255,255,255,0.05)",
            border: isConnected ? "1px solid rgba(22,163,74,0.3)" : "1px solid rgba(255,255,255,0.08)",
            color: isConnected ? "#4ade80" : "#71717a",
          }}
          aria-expanded={showSetup}
        >
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: isConnected ? "#4ade80" : "#71717a" }}
          />
          {isConnected ? `Sheet connected (${practiceCount} practices)` : "Demo data"}
        </button>
        {isConnected && (
          <button
            onClick={refreshSheet}
            disabled={loading}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono cursor-pointer transition-colors bg-white/5 border border-white/8 text-zinc-400 hover:text-zinc-200 hover:bg-white/8 disabled:opacity-50 disabled:cursor-wait"
            title="Refresh data from Google Sheet"
          >
            <svg
              className="w-3 h-3"
              style={loading ? { animation: "spin 1s linear infinite" } : undefined}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h5M20 20v-5h-5M20.49 9A9 9 0 0 0 5.64 5.64L4 9m16 6l-1.64 3.36A9 9 0 0 1 3.51 15" />
            </svg>
            {loading ? "Syncing\u2026" : "Refresh"}
          </button>
        )}
      </div>

      <div className="flex items-center gap-2">
        <div className="flex rounded-lg p-0.5 bg-white/5 border border-white/8">
          {(["journey", "sdlc"] as const).map((v) => (
            <button
              key={v}
              onClick={() => {
                setView(v);
                setSelected(null);
              }}
              className="px-3.5 py-1.5 text-xs font-medium border-none rounded-md cursor-pointer font-sans transition-all"
              style={{
                background: view === v ? "rgba(255,255,255,0.1)" : "transparent",
                color: view === v ? "#e4e4e7" : "#71717a",
              }}
            >
              {v === "journey" ? "Journey" : "SDLC"}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-white/4 rounded-full border border-white/8">
          <div className="w-12 h-1 bg-white/8 rounded-sm overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-400 to-purple-400 rounded-sm transition-[width] duration-400"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-[11px] font-mono text-zinc-400">
            {completedCount}/{practiceCount}
          </span>
        </div>
      </div>
    </header>
  );
}
